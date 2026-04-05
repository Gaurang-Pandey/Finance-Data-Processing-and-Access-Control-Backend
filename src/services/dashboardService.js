const FinancialRecord = require('../models/FinancialRecord');

const getSummary = async (reqUser, dateRange = {}) => {
  let match = {};

  if (reqUser.role !== 'admin') {
    match.user = reqUser._id;
  }

  if (dateRange.startDate || dateRange.endDate) {
    match.date = {};
    if (dateRange.startDate) match.date.$gte = new Date(dateRange.startDate);
    if (dateRange.endDate) match.date.$lte = new Date(dateRange.endDate);
  }

  const records = await FinancialRecord.find(match);

  let income = 0;
  let expense = 0;

  records.forEach(r => {
    if (r.type === 'income') income += r.amount;
    else expense += r.amount;
  });

  return {
    totalIncome: income,
    totalExpenses: expense,
    netBalance: income - expense,
  };
};


const getCategoryTotals = async (reqUser) => {
  let match = {};

  if (reqUser.role !== 'admin') {
    match.user = reqUser._id;
  }

  return FinancialRecord.aggregate([
    { $match: match },
    {
      $group: {
        _id: '$category',
        total: { $sum: '$amount' },
      },
    },
    { $sort: { total: -1 } },
  ]);
};


const getRecentTransactions = async (reqUser, limit = 10) => {
  let filter = {};

  if (reqUser.role !== 'admin') {
    filter.user = reqUser._id;
  }

  return FinancialRecord.find(filter)
    .sort({ date: -1 })
    .limit(limit);
};


const getMonthlyTrends = async (reqUser, months = 6) => {
  let match = {};

  if (reqUser.role !== 'admin') {
    match.user = reqUser._id;
  }

  const records = await FinancialRecord.find(match);

  const monthlyData = {};

  records.forEach(r => {
    const key = `${r.date.getFullYear()}-${r.date.getMonth() + 1}`;

    if (!monthlyData[key]) {
      monthlyData[key] = { income: 0, expense: 0 };
    }

    if (r.type === 'income') monthlyData[key].income += r.amount;
    else monthlyData[key].expense += r.amount;
  });

  return Object.entries(monthlyData).map(([key, value]) => ({
    month: key,
    income: value.income,
    expense: value.expense,
    net: value.income - value.expense,
  }));
};


const getTopSpendingCategories = async (reqUser, topN = 5) => {
  let match = { type: 'expense' };

  if (reqUser.role !== 'admin') {
    match.user = reqUser._id;
  }

  return FinancialRecord.aggregate([
    { $match: match },
    {
      $group: {
        _id: '$category',
        total: { $sum: '$amount' },
      },
    },
    { $sort: { total: -1 } },
    { $limit: topN },
  ]);
};

module.exports = {
  getSummary,
  getCategoryTotals,
  getRecentTransactions,
  getMonthlyTrends,
  getTopSpendingCategories,
};