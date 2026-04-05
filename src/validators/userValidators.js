const { body, query } = require('express-validator');

const updateUserValidator = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),

  body('email')
    .optional()
    .trim()
    .isEmail().withMessage('Invalid email')
    .normalizeEmail(),

  body('role')
    .optional()
    .isIn(['viewer', 'analyst', 'admin']).withMessage('Role must be viewer, analyst, or admin'),

  body('status')
    .optional()
    .isIn(['active', 'inactive']).withMessage('Status must be active or inactive'),
];

const userQueryValidator = [
  query('role')
    .optional()
    .isIn(['viewer', 'analyst', 'admin']).withMessage('Role filter must be viewer, analyst, or admin'),

  query('status')
    .optional()
    .isIn(['active', 'inactive']).withMessage('Status filter must be active or inactive'),

  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
];

module.exports = { updateUserValidator, userQueryValidator };
