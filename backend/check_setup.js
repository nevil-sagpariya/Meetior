'use strict';

/**
 * Meetior PC Setup & Database Auto-Diagnostics
 * Run this on any new PC to detect and auto-fix database/env issues.
 */

const fs = require('fs');
const path = require('path');

let mysql;
try {
  mysql = require('mysql2/promise');
} catch (e) {
  console.log('\n' + '='.repeat(65));
  console.log('   🔍 MEETIOR PC & DATABASE DIAGNOSTIC TOOL');
  console.log('='.repeat(65));
  console.log('\n❌ Node dependencies are missing on this computer!');
  console.log('👉 Please run this command first:');
  console.log('   npm install\n');
  console.log('After npm install finishes, run "npm run check" again.\n');
  process.exit(1);
}

const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, '.env.example');

console.log('\n' + '='.repeat(65));
console.log('   🔍 MEETIOR PC & DATABASE DIAGNOSTIC TOOL');
console.log('='.repeat(65));

async function runDiagnostics() {
  let issuesFound = 0;

  // 1. Check .env file (never overwrite an existing .env file)
  console.log('\n[1/5] Checking configuration (.env file)...');
  if (!fs.existsSync(envPath)) {
    issuesFound++;
    console.log('  ❌ Missing meetior/backend/.env file!');
    console.log('  👉 Setup instructions:');
    console.log('     1. Copy the template: cp backend/.env.example backend/.env');
    console.log('     2. Set DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, and JWT_SECRET in backend/.env');
    console.log('     3. Re-run: npm run check');
    console.log('\n' + '='.repeat(65) + '\n');
    process.exitCode = 1;
    return;
  }
  console.log('  ✅ .env file found.');

  // Load environment variables
  require('dotenv').config({ path: envPath });

  const host = process.env.DB_HOST || 'localhost';
  const port = parseInt(process.env.DB_PORT, 10) || 3306;
  const user = process.env.DB_USER || 'root';
  const password = process.env.DB_PASSWORD;
  const database = process.env.DB_NAME || 'meetior_db';
  const jwtSecret = process.env.JWT_SECRET || '';

  console.log(`\n[2/5] Connection settings detected:`);
  console.log(`  • Host: ${host}:${port}`);
  console.log(`  • User: ${user}`);
  console.log(`  • DB_PASSWORD: ${password === undefined ? '(unset)' : (password ? '********' : '(empty)')}`);
  console.log(`  • Target DB: ${database}`);

  if (password === undefined || password === 'your_mysql_password_here') {
    issuesFound++;
    console.log('  ❌ DB_PASSWORD is missing or still uses the example placeholder in meetior/backend/.env.');
    console.log('     👉 Open meetior/backend/.env and set DB_PASSWORD to your local MySQL password.');
    console.log('\n' + '='.repeat(65) + '\n');
    process.exitCode = 1;
    return;
  }

  if (!jwtSecret || jwtSecret === 'change_this_to_a_long_random_secret' || jwtSecret.length < 16) {
    issuesFound++;
    console.log('  ⚠️  JWT_SECRET is missing, weak, or still uses the example placeholder in meetior/backend/.env.');
    console.log('     👉 Generate a strong random secret (32+ chars) and set JWT_SECRET in meetior/backend/.env.');
  }

  // 2. Test raw MySQL connection using .env credentials only
  console.log('\n[3/5] Testing MySQL Server connection...');
  let rootConn;
  try {
    rootConn = await mysql.createConnection({
      host,
      port,
      user,
      password
    });
    console.log('  ✅ Successfully authenticated to MySQL server!');
  } catch (err) {
    issuesFound++;
    if (err.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('  ❌ MySQL Connection Failed: Access denied for configured DB_USER / DB_PASSWORD.');
      console.log('     💡 FIX: Update DB_USER and DB_PASSWORD in meetior/backend/.env to match your local MySQL instance.');
    } else if (err.code === 'ECONNREFUSED') {
      console.log('  ❌ MySQL Connection Failed: Could not connect to MySQL on port ' + port + '.');
      console.log('     💡 FIX: Ensure the MySQL service is running (e.g., MySQL80 in services.msc on Windows).');
    } else {
      console.log('  ❌ MySQL Connection Failed: ' + err.message);
    }
    console.log('\n' + '='.repeat(65) + '\n');
    process.exitCode = 1;
    return;
  }

  // 3. Check if database exists
  console.log(`\n[4/5] Checking database '${database}'...`);
  try {
    const [dbs] = await rootConn.query('SHOW DATABASES LIKE ?;', [database]);
    if (dbs.length === 0) {
      issuesFound++;
      console.log(`  ⚠️  Database '${database}' does not exist on this PC.`);
      console.log(`  ⏳ Auto-creating database '${database}' now...`);
      await rootConn.query(`CREATE DATABASE \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);
      console.log(`  ✅ Successfully created '${database}'!`);
    } else {
      console.log(`  ✅ Database '${database}' already exists.`);
    }
  } catch (err) {
    console.log('  ❌ Could not check/create database: ' + err.message);
  } finally {
    await rootConn.end();
  }

  // 4. Check tables in meetior_db
  console.log(`\n[5/5] Checking tables inside '${database}'...`);
  try {
    const appConn = await mysql.createConnection({
      host,
      port,
      user,
      password,
      database
    });

    const [tables] = await appConn.query('SHOW TABLES;');
    const tableCount = tables.length;
    console.log(`  • Found ${tableCount} tables in '${database}'.`);

    if (tableCount === 0) {
      issuesFound++;
      console.log('  ⚠️  Database is empty (no tables yet).');
      console.log('  💡 FIX: Run this command in terminal to create all tables & seed sample events:');
      console.log('     👉 npm run reset:clean');
    } else {
      const [events] = await appConn.query('SELECT COUNT(*) as cnt FROM events;');
      console.log(`  • Found ${events[0].cnt} events in database.`);
      console.log('  ✅ Database is populated and ready!');
    }
    await appConn.end();
  } catch (err) {
    console.log('  ❌ Error checking tables: ' + err.message);
  }

  // Summary
  console.log('\n' + '='.repeat(65));
  if (issuesFound === 0) {
    console.log('  🎉 ALL CHECKS PASSED! EVERYTHING IS 100% READY.');
    console.log('  🚀 You can now start the server with: node server.js');
  } else {
    console.log('  ⚠️  Diagnostics completed. Please follow the instructions above.');
  }
  console.log('='.repeat(65) + '\n');
}

runDiagnostics();
