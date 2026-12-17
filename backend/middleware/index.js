'use strict';

const authMiddleware = require('./authMiddleware');
const roleMiddleware = require('./roleMiddleware');
const uploadMiddleware = require('./uploadMiddleware');
const adminPermissionMiddleware = require('./adminPermissionMiddleware');
const rateLimitMiddleware = require('./rateLimitMiddleware');

module.exports = {
  ...authMiddleware,
  ...roleMiddleware,
  ...uploadMiddleware,
  ...adminPermissionMiddleware,
  ...rateLimitMiddleware,
  authMiddleware: authMiddleware.authMiddleware || authMiddleware,
  roleMiddleware: roleMiddleware.roleMiddleware || roleMiddleware,
  uploadMiddleware: uploadMiddleware.uploadMiddleware || uploadMiddleware,
  adminPermissionMiddleware,
  rateLimitMiddleware
};
