const express = require('express');
const router = express.Router();

const authRoutes      = require('./authRoutes');
const userRoutes      = require('./userRoutes');
const recordRoutes    = require('./recordRoutes');
const dashboardRoutes = require('./dashboardRoutes');

router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Finance Dashboard API is running.',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  });
});

router.use('/auth',      authRoutes);
router.use('/users',     userRoutes);
router.use('/records',   recordRoutes);
router.use('/dashboard', dashboardRoutes);

module.exports = router;
