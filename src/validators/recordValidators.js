const { body, query, param } = require('express-validator');
const { recordTypes, recordCategories } = require('../config/constants');

const createRecordValidator = [
  body('amount')
    .notEmpty().withMessage('Amount is required')
    .isFloat({ min: 0.01 }).withMessage('Amount must be a positive number greater than 0'),

  body('type')
    .notEmpty().withMessage('Type is required')
    .isIn(recordTypes).withMessage(`Invalid type`),

  body('category')
    .notEmpty().withMessage('Category is required')
    .isIn(recordCategories).withMessage(`Invalid category`),

  body('date')
    .optional()
    .isISO8601().withMessage('Date must be a valid ISO 8601 date (e.g. 2024-01-15)'),

  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Notes cannot exceed 500 characters'),
];

const updateRecordValidator = [
  body('amount')
    .optional()
    .isFloat({ min: 0.01 }).withMessage('Amount must be a positive number greater than 0'),

  body('type')
    .optional()
    .isIn(recordTypes).withMessage(`Invalid type`),

  body('category')
    .optional()
    .isIn(recordCategories).withMessage(`Invalid category`),

  body('date')
    .optional()
    .isISO8601().withMessage('Date must be a valid ISO 8601 date'),

  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Notes cannot exceed 500 characters'),
];

const recordQueryValidator = [
  query('type')
    .optional()
    .isIn(recordTypes).withMessage(`Type filter must be one of: ${recordTypes.join(', ')}`),

  query('category')
    .optional()
    .isIn(recordCategories).withMessage(`Category filter must be one of: ${recordCategories.join(', ')}`),

  query('startDate')
    .optional()
    .isISO8601().withMessage('startDate must be a valid ISO 8601 date'),

  query('endDate')
    .optional()
    .isISO8601().withMessage('endDate must be a valid ISO 8601 date'),

  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),

  query('minAmount')
    .optional()
    .isFloat({ min: 0 }).withMessage('minAmount must be a non-negative number'),

  query('maxAmount')
    .optional()
    .isFloat({ min: 0 }).withMessage('maxAmount must be a non-negative number'),
];

const mongoIdValidator = (paramName = 'id') => [
  param(paramName)
    .isMongoId().withMessage(`Invalid ${paramName} format`),
];

module.exports = {
  createRecordValidator,
  updateRecordValidator,
  recordQueryValidator,
  mongoIdValidator,
};
