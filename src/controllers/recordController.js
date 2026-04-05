const recordService = require('../services/recordService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/responseFormatter');


const createRecord = asyncHandler(async (req, res) => {
  const record = await recordService.createRecord(req.body, req.user._id);
  sendSuccess(res, 201, 'Record created.', { record });
});


const getAllRecords = asyncHandler(async (req, res) => {
  const { records, meta } = await recordService.getAllRecords(req.query, req.user);
  sendSuccess(res, 200, 'Records fetched.', { records }, meta);
});


const getRecordById = asyncHandler(async (req, res) => {
  const record = await recordService.getRecordById(req.params.id, req.user);
  sendSuccess(res, 200, 'Records fetched.', { record });
});


const updateRecord = asyncHandler(async (req, res) => {
  const record = await recordService.updateRecord(req.params.id, req.body, req.user);
  sendSuccess(res, 200, 'Record updated.', { record });
});


const deleteRecord = asyncHandler(async (req, res) => {
  await recordService.deleteRecord(req.params.id, req.user);
  sendSuccess(res, 200, 'Record deleted.');
});

module.exports = { createRecord, getAllRecords, getRecordById, updateRecord, deleteRecord };
