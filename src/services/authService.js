const User = require('../models/User');
const AppError = require('../utils/AppError');
const { generateToken } = require('../utils/jwtHelper');

const register = async ({ name, email, password, role }) => {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new AppError("Email already exists", 409);
  }

  const user = await User.create({ name, email, password, role });

  const token = generateToken({ id: user._id, role: user.role });

  return { user: user.toSafeObject(), token };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    throw new AppError("Invalid email or password", 401);
  }

  if (user.status === "inactive") {
    throw new AppError("Account is inactive", 403);
  }

  await User.findByIdAndUpdate(user._id, { lastLogin: new Date() });

  const token = generateToken({ id: user._id, role: user.role });

  return { user: user.toSafeObject(), token };
};

const getProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) throw new AppError("User not found.", 404);
  return user.toSafeObject();
};

const updateProfile = async (userId, data) => {
  const allowedFields = ["name", "email"];
  const updates = {};
  allowedFields.forEach((field) => {
    if (data[field] !== undefined) updates[field] = data[field];
  });
  if (Object.keys(updates).length === 0) {
    throw new AppError("No valid fields provided for update.", 400);
  }
  if (updates.email) {
    const existing = await User.findOne({
      email: updates.email,
      _id: { $ne: userId },
    });
    if (existing) throw new AppError("This email is already in use.", 409);
  }
  const user = await User.findByIdAndUpdate(userId, updates, {
    new: true,
    runValidators: true,
  });
  if (!user) throw new AppError("User not found.", 404);
  return user.toSafeObject();
};

const changePassword = async (userId, { currentPassword, newPassword }) => {
  const user = await User.findById(userId).select("+password");
  if (!user) throw new AppError("User not found.", 404);
  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) throw new AppError("Current password is incorrect.", 401);
  user.password = newPassword;
  await user.save();
};

module.exports = { register, login, getProfile, updateProfile, changePassword };
