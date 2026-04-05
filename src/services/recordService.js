const FinancialRecord = require('../models/FinancialRecord');
const AppError = require('../utils/AppError');

const createRecord = async (data, userId) => {
  const record = await FinancialRecord.create({
    ...data,
    user: userId,
  });
  return record;
};

const getAllRecords = async (query, reqUser) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  let filter = {};

  if (query.type) filter.type = query.type;
  if (query.category) filter.category = query.category;

  if (query.startDate || query.endDate) {
    filter.date = {};
    if (query.startDate) filter.date.$gte = new Date(query.startDate);
    if (query.endDate) filter.date.$lte = new Date(query.endDate);
  }

  if (reqUser.role !== 'admin') {
    filter.user = reqUser._id;
  }

  const records = await FinancialRecord.find(filter)
    .populate('user', 'name email role')
    .sort({ date: -1 })
    .skip(skip)
    .limit(limit);

  const totalDocs = await FinancialRecord.countDocuments(filter);

  return {
    records,
    meta: {
      page,
      limit,
      totalDocs,
      totalPages: Math.ceil(totalDocs / limit),
    },
  };
};

const getRecordById = async (recordId, reqUser) => {
  const record = await FinancialRecord.findById(recordId).populate('user', 'name email role');

  if (!record) throw new AppError('Record not found', 404);

  if (reqUser.role !== 'admin' && String(record.user._id) !== String(reqUser._id)) {
    throw new AppError('Not allowed to access this record', 403);
  }

  return record;
};

const updateRecord = async (recordId, data, reqUser) => {
  const record = await FinancialRecord.findById(recordId);

  if (!record) throw new AppError('Record not found', 404);

  if (reqUser.role !== 'admin' && String(record.user) !== String(reqUser._id)) {
    throw new AppError('Not allowed to update this record', 403);
  }

  if (data.amount !== undefined) record.amount = data.amount;
  if (data.type !== undefined) record.type = data.type;
  if (data.category !== undefined) record.category = data.category;
  if (data.date !== undefined) record.date = data.date;
  if (data.notes !== undefined) record.notes = data.notes;

  await record.save();

  return record;
};

const deleteRecord = async (recordId, reqUser) => {
  const record = await FinancialRecord.findById(recordId);

  if (!record) throw new AppError('Record not found', 404);

  if (reqUser.role !== 'admin' && String(record.user) !== String(reqUser._id)) {
    throw new AppError('Not allowed to delete this record', 403);
  }

  record.isDeleted = true;
  record.deletedAt = new Date();

  await record.save();
};

module.exports = {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
};