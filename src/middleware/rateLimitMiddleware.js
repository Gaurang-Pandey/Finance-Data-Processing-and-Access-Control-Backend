const rateLimit = require('express-rate-limit');
const config = require('../config/constants');

const apiLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'fail',
    message: `Too many requests, try again later.`,
  },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'fail',
    message: 'Too many login attempts, try again later.',
  },
});

module.exports = { apiLimiter, authLimiter };
