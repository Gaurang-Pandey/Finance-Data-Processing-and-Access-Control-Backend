const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');
const validate = require('../middleware/validateMiddleware');
const { updateUserValidator, userQueryValidator } = require('../validators/userValidators');
const { mongoIdValidator } = require('../validators/recordValidators');

router.use(protect, adminOnly);
router.get('/', userQueryValidator, validate, userController.getAllUsers);
router.get('/stats', userController.getUserStats);
router.get('/:id', mongoIdValidator('id'), validate, userController.getUserById);
router.patch('/:id',mongoIdValidator('id'),updateUserValidator,validate,userController.updateUser);
router.delete('/:id', mongoIdValidator('id'), validate, userController.deleteUser);
module.exports = router;
