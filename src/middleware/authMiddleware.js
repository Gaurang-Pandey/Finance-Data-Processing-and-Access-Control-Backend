const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { verifyToken } = require('../utils/jwtHelper');

const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError('Please login!!!', 401);
  }

  const token = authHeader.split(' ')[1];

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      throw new AppError('Token expired, please login again', 401);
    }
    throw new AppError('Invalid token', 401);
  }

  const user = await User.findById(decoded.id).select('+status');

  if (!user) {
    throw new AppError('User not found', 401);
  }

  if (user.status === 'inactive') {
    throw new AppError('Account is inactive', 403);
  }

  req.user = user;
  next();
});

module.exports = { protect };