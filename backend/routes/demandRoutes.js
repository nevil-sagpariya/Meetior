'use strict';
const express = require('express');
const router = express.Router();
const { authMiddleware, optionalAuth } = require('../middleware/authMiddleware');
const { requireOrganizer } = require('../middleware/roleMiddleware');
const { body, param, validationResult } = require('express-validator');
const {
  getDemands,
  createDemand,
  getDemandById,
  supportDemand,
  unsupportDemand,
  respondToDemand,
} = require('../controllers/demandController');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMsg = errors.array().map(e => e.msg).join(' ');
    return res.status(422).json({ success: false, message: errorMsg, errors: errors.array() });
  }
  next();
};

const createDemandRules = [
  body('title').trim().isLength({ min: 3, max: 200 }).withMessage('Demand title must be 3–200 characters.'),
  body('city').trim().isLength({ min: 2, max: 100 }).withMessage('City must be 2–100 characters.'),
  body('description').optional({ checkFalsy: true }).trim().isLength({ max: 2000 }).withMessage('Description must be at most 2000 characters.'),
  body('category_id').optional({ checkFalsy: true }).isInt({ min: 1 }).withMessage('Category ID must be a positive integer.'),
  body('preferred_location').optional({ checkFalsy: true }).trim().isLength({ max: 255 }).withMessage('Preferred location must be at most 255 characters.'),
  body('preferred_date').optional({ checkFalsy: true }).isISO8601().withMessage('Preferred date must be a valid date (YYYY-MM-DD).'),
];

const respondDemandRules = [
  param('id').isInt({ min: 1 }).withMessage('Valid demand ID is required.'),
  body('status').isIn(['Open', 'Considering', 'Planning', 'Fulfilled', 'Not Possible']).withMessage('Invalid demand response status.'),
  body('response_message').optional({ checkFalsy: true }).trim().isLength({ max: 2000 }).withMessage('Response message must be at most 2000 characters.'),
  body('linked_event_id').optional({ checkFalsy: true }).isInt({ min: 1 }).withMessage('Linked event ID must be a positive integer.'),
];

router.get('/', optionalAuth, getDemands);
router.post('/', authMiddleware, createDemandRules, validate, createDemand);
router.get('/:id', optionalAuth, getDemandById);
router.post('/:id/support', authMiddleware, supportDemand);
router.delete('/:id/support', authMiddleware, unsupportDemand);
router.post('/:id/responses', authMiddleware, requireOrganizer, respondDemandRules, validate, respondToDemand);

module.exports = router;
