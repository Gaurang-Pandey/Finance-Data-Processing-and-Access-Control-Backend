const express = require('express');
const router = express.Router();

const dashboardController = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');
const { analystAndUp, allRoles } = require('../middleware/roleMiddleware');

router.use(protect);
router.get('/summary', allRoles, dashboardController.getSummary);
router.get('/recent', allRoles, dashboardController.getRecentTransactions);
router.get('/categories', analystAndUp, dashboardController.getCategoryTotals);
router.get('/trends', analystAndUp, dashboardController.getMonthlyTrends);
router.get('/top-spending', analystAndUp, dashboardController.getTopSpendingCategories);

module.exports = router;
