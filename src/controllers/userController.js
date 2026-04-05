const userService = require('../services/userService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/responseFormatter');


const getAllUsers = asyncHandler(async (req, res) => {
  const { users, meta } = await userService.getAllUsers(req.query);
  sendSuccess(res, 200, 'Users fetched.', { users }, meta);
});


const getUserStats = asyncHandler(async (req, res) => {
  const stats = await userService.getUserStats();
  sendSuccess(res, 200, 'User stats fetched.', { stats });
});


const getUserById = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  sendSuccess(res, 200, 'User fetched.', { user });
});


const updateUser = asyncHandler(async (req, res) => {
  const user = await userService.updateUser(req.params.id, req.body, req.user._id);
  sendSuccess(res, 200, 'User updated.', { user });
});


const deleteUser = asyncHandler(async (req, res) => {
  await userService.deleteUser(req.params.id, req.user._id);
  sendSuccess(res, 200, 'User deleted.');
});

module.exports = { getAllUsers, getUserById, updateUser, deleteUser, getUserStats };
