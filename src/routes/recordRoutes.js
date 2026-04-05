const express = require('express');
const router = express.Router();

const recordController = require('../controllers/recordController');
const { protect } = require('../middleware/authMiddleware');
const { analystAndUp, allRoles } = require('../middleware/roleMiddleware');
const validate = require('../middleware/validateMiddleware');
const {
  createRecordValidator,
  updateRecordValidator,
  recordQueryValidator,
  mongoIdValidator,
} = require('../validators/recordValidators');

router.use(protect);

router
  .route('/')
  .get(allRoles, recordQueryValidator, validate, recordController.getAllRecords)
  .post(analystAndUp, createRecordValidator, validate, recordController.createRecord);


router
  .route('/:id')
  .get(allRoles, mongoIdValidator('id'), validate, recordController.getRecordById)
  .patch(analystAndUp, mongoIdValidator('id'), updateRecordValidator, validate, recordController.updateRecord)
  .delete(analystAndUp, mongoIdValidator('id'), validate, recordController.deleteRecord);

module.exports = router;
