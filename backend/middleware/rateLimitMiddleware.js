'use strict';

const rateLimit = require('express-rate-limit');

const isTestEnv = process.env.NODE_ENV === 'test';

const buildLimiter = ({ windowMs, max, testMax, message }) =>
  rateLimit({
    windowMs,
    limit: isTestEnv ? (testMax ?? 300) : max,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({ success: false, message });
    },
  });

// Brute-force & credential stuffing protection on login/register
const authStrictLimiter = buildLimiter({
  windowMs: 15 * 60 * 1000,
  max: 25,
  message: 'Too many authentication attempts. Please try again in 15 minutes.',
});

// General auth session & profile endpoints
const authGeneralLimiter = buildLimiter({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many account requests. Please slow down and try again shortly.',
});

// Admin authentication endpoints (in addition to per-account/IP lockout)
const adminAuthLimiter = buildLimiter({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: 'Too many administrator authentication attempts. Please wait 15 minutes.',
});

// Payment order, verification, and QR endpoints
const paymentLimiter = buildLimiter({
  windowMs: 15 * 60 * 1000,
  max: 40,
  message: 'Too many payment requests. Please wait a few minutes and try again.',
});

module.exports = {
  authStrictLimiter,
  authGeneralLimiter,
  adminAuthLimiter,
  paymentLimiter,
};
