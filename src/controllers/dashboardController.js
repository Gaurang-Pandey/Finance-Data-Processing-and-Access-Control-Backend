const dashboardService = require('../services/dashboardService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/responseFormatter');

const getSummary = asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;
  const summary = await dashboardService.getSummary(req.user, { startDate, endDate });
  sendSuccess(res, 200, 'Summary fetched.', { summary });
});


const getCategoryTotals = asyncHandler(async (req, res) => {
  const categories = await dashboardService.getCategoryTotals(req.user);
  sendSuccess(res, 200, 'Category totals fetched.', { categories });
});


const getRecentTransactions = asyncHandler(async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit, 10) || 10, 50);
  const transactions = await dashboardService.getRecentTransactions(req.user, limit);
  sendSuccess(res, 200, 'Recent transactions fetched.', { transactions });
});


const getMonthlyTrends = asyncHandler(async (req, res) => {
  const months = Math.min(parseInt(req.query.months, 10) || 6, 24);
  const trends = await dashboardService.getMonthlyTrends(req.user, months);
  sendSuccess(res, 200, 'Monthly trends fetched.', { trends });
});


const getTopSpendingCategories = asyncHandler(async (req, res) => {
  const topN = Math.min(parseInt(req.query.topN, 10) || 5, 20);
  const categories = await dashboardService.getTopSpendingCategories(req.user, topN);
  sendSuccess(res, 200, 'Top categories fetched.', { categories });
});

module.exports = {
  getSummary,
  getCategoryTotals,
  getRecentTransactions,
  getMonthlyTrends,
  getTopSpendingCategories,
};
