const User = require('../models/userModel');
const Task = require('../models/taskModel');

exports.listUsers = async (req, res, next) => {
  try {
    const users = await User.find({}, 'username email role createdAt');
    res.json({ users });
  } catch (err) {
    next(err);
  }
};

exports.createUser = async (req, res, next) => {
  try {
    const { username, email, password, role } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already in use' });
    const user = await User.create({ username, email, password, role: role || 'user' });
    res.status(201).json({ user: { id: user._id, username: user.username, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    // prevent deleting admin accounts
    const target = await User.findById(id);
    if (!target) return res.status(404).json({ message: 'User not found' });
    if (target.role === 'admin') return res.status(403).json({ message: 'Cannot delete admin user' });
    // prevent deleting self
    if (req.user && req.user.id && req.user.id.toString() === id.toString()) return res.status(400).json({ message: 'Cannot delete yourself' });
    await User.deleteOne({ _id: id });
    // optionally unassign tasks
    await Task.updateMany({ assignedUser: id }, { $unset: { assignedUser: 1 } });
    res.json({ message: 'User removed' });
  } catch (err) {
    next(err);
  }
};

exports.assignTask = async (req, res, next) => {
  try {
    const { taskId } = req.params;
    const { userId } = req.body;
    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    task.assignedUser = userId;
    await task.save();
    res.json({ task });
  } catch (err) {
    next(err);
  }
};

exports.updateUserRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.role = role;
    await user.save();
    res.json({ id: user._id, username: user.username, email: user.email, role: user.role });
  } catch (err) {
    next(err);
  }
};
