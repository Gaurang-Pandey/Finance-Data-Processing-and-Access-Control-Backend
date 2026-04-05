const User = require('../models/User');
const FinancialRecord = require('../models/FinancialRecord');
const AppError = require('../utils/AppError');

const getAllUsers = async (query) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  let filter = {};

  if (query.role) filter.role = query.role;
  if (query.status) filter.status = query.status;

  if (query.search) {
    filter.$or = [
      { name: { $regex: query.search, $options: 'i' } },
      { email: { $regex: query.search, $options: 'i' } },
    ];
  }

  const users = await User.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const totalDocs = await User.countDocuments(filter);

  return {
    users: users.map((u) => u.toSafeObject()),
    meta: {
      page,
      limit,
      totalDocs,
      totalPages: Math.ceil(totalDocs / limit),
    },
  };
};

const getUserById = async (userId) => {
  const user = await User.findById(userId);
  if (!user) throw new AppError('User not found', 404);
  return user.toSafeObject();
};

const updateUser = async (targetUserId, data, requesterId) => {
  if (
    String(targetUserId) === String(requesterId) &&
    data.status === 'inactive'
  ) {
    throw new AppError('Cannot deactivate your own account', 400);
  }

  const updates = {};

  if (data.name !== undefined) updates.name = data.name;
  if (data.email !== undefined) updates.email = data.email;
  if (data.role !== undefined) updates.role = data.role;
  if (data.status !== undefined) updates.status = data.status;

  if (Object.keys(updates).length === 0) {
    throw new AppError('No valid fields to update', 400);
  }

  if (updates.email) {
    const exists = await User.findOne({
      email: updates.email,
      _id: { $ne: targetUserId },
    });

    if (exists) throw new AppError('Email already in use', 409);
  }

  const user = await User.findByIdAndUpdate(targetUserId, updates, {
    new: true,
    runValidators: true,
  });

  if (!user) throw new AppError('User not found', 404);

  return user.toSafeObject();
};

const deleteUser = async (targetUserId, requesterId) => {
  if (String(targetUserId) === String(requesterId)) {
    throw new AppError('Cannot delete your own account', 400);
  }

  const user = await User.findByIdAndDelete(targetUserId);
  if (!user) throw new AppError('User not found', 404);

  await FinancialRecord.deleteMany({ user: targetUserId });
};

const getUserStats = async () => {
  const users = await User.find();

  let total = users.length;
  let byRole = {};
  let byStatus = {};

  users.forEach((u) => {
    byRole[u.role] = (byRole[u.role] || 0) + 1;
    byStatus[u.status] = (byStatus[u.status] || 0) + 1;
  });

  return {
    total,
    byRole,
    byStatus,
  };
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserStats,
};