const AppError = require('../utils/AppError');

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError('Please login first', 401));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new AppError('You do not have permission to perform this action', 403)
      );
    }

    next();
  };
};

const adminOnly = authorize('admin');
const analystAndUp = authorize('analyst', 'admin');
const allRoles = authorize('viewer', 'analyst', 'admin');

module.exports = { authorize, adminOnly, analystAndUp, allRoles };