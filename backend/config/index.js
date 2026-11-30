'use strict';

const sequelize = require('./database');

module.exports = {
  sequelize,
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET,
  uploadDir: process.env.UPLOAD_DIR || 'uploads',
};
