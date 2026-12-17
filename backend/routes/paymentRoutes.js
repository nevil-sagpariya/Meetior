'use strict';
const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/authMiddleware');
const { paymentLimiter } = require('../middleware/rateLimitMiddleware');
const { createOrder, verifyPayment, webhook, demoWalletPay, getUpiQr } = require('../controllers/paymentController');

router.post('/create-order', paymentLimiter, authMiddleware, createOrder);
router.post('/verify', paymentLimiter, authMiddleware, verifyPayment);
router.post('/demo-wallet-pay', paymentLimiter, authMiddleware, demoWalletPay);
router.get('/upi-qr', paymentLimiter, authMiddleware, getUpiQr);
router.post('/webhook', express.raw({ type: 'application/json' }), webhook);

module.exports = router;
