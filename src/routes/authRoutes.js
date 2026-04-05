const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const {
  registerValidator,
  loginValidator,
  changePasswordValidator,
} = require('../validators/authValidators');

router.post(
  '/register',
  registerValidator,
  validate,
  authController.register
);

router.post(
  '/login',
  loginValidator,
  validate,
  authController.login
);


router.get('/me', protect, authController.getMe);

router.patch('/me', protect, authController.updateMe);

router.patch(
  '/me/password',
  protect,
  changePasswordValidator,
  validate,
  authController.changePassword
);

module.exports = router;
