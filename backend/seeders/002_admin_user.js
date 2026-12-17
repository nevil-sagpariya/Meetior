'use strict';
const path = require('path');
const fs = require('fs');
const envPath = path.join(__dirname, '..', '.env');
require('dotenv').config({ path: envPath });
const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');

async function seedAdmin() {
  try {
    if (!fs.existsSync(envPath)) {
      console.error('❌ Missing meetior/backend/.env file. Copy backend/.env.example to backend/.env and configure ADMIN_SEED_PASSWORD before running this seeder.');
      process.exit(1);
    }

    const adminPassword = process.env.ADMIN_SEED_PASSWORD;
    if (!adminPassword || adminPassword === 'set_a_strong_admin_password' || adminPassword.length < 8) {
      console.error('❌ ADMIN_SEED_PASSWORD is missing or too weak in meetior/backend/.env. Set a password of at least 8 characters in ADMIN_SEED_PASSWORD before running this seeder.');
      process.exit(1);
    }

    const adminEmail = (process.env.ADMIN_SEED_EMAIL || 'admin@meetior.in').trim().toLowerCase();
    const [existing] = await sequelize.query(
      'SELECT user_id FROM Users WHERE email = ?',
      { replacements: [adminEmail] }
    );

    if (existing.length === 0) {
      const hash = await bcrypt.hash(adminPassword, 10);
      await sequelize.query(
        `INSERT INTO Users (name, email, password_hash, role, admin_role, account_status, city, district, state, created_at, updated_at)
         VALUES (?, ?, ?, 'Admin', 'Super Admin', 'active', 'Ahmedabad', 'Ahmedabad', 'Gujarat', NOW(), NOW())`,
        { replacements: ['Meetior Administrator', adminEmail, hash] }
      );
      console.log(`✅ Admin user seeded for ${adminEmail} (password loaded from ADMIN_SEED_PASSWORD; not logged).`);
    } else {
      console.log('ℹ️ Admin user already exists.');
    }
  } catch (err) {
    console.error('Seed admin error:', err.message || err);
    process.exit(1);
  }
}

seedAdmin().then(() => process.exit(0));
