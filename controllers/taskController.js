const Task = require('../models/taskModel');

// helper: ensure the current user owns the task or is admin
async function ensureOwnership(task, reqUser) {
  if (!task) return false;
  if (!reqUser) return false;
  // admins may operate on any task
  if (reqUser.role === 'admin') return true;
  if (!task.assignedUser) return false;
  // assignedUser may be an ObjectId or populated document
  const assignedId = task.assignedUser._id ? task.assignedUser._id.toString() : task.assignedUser.toString();
  return assignedId === reqUser.id.toString();
}

exports.getTasks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

  // Admins should see all tasks; normal users see only their assigned tasks
  const filter = (req.user && req.user.role === 'admin') ? {} : { assignedUser: req.user && req.user.id };

    const [tasks, total] = await Promise.all([
      Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).populate('assignedUser', 'username email'),
      Task.countDocuments(filter)
    ]);

    res.json({ page, limit, total, tasks });
  } catch (err) {
    next(err);
  }
};

exports.createTask = async (req, res, next) => {
  try {
    const data = Object.assign({}, req.body);
    // assign to the logged in user by default if not provided
    if (!data.assignedUser && req.user) data.assignedUser = req.user.id;
    const task = await Task.create(data);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

exports.getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate('assignedUser', 'username email');
    if (!task) return res.status(404).json({ message: 'Task not found' });
    // allow owner or admins to view
    if (req.user && req.user.role !== 'admin' && task.assignedUser && task.assignedUser._id.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  if (!ensureOwnership(task, req.user)) return res.status(403).json({ message: 'Forbidden' });
    Object.assign(task, req.body);
    await task.save();
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
  if (!['pending', 'on-hold', 'completed'].includes(status)) return res.status(400).json({ message: 'Invalid status' });
    const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  if (!ensureOwnership(task, req.user)) return res.status(403).json({ message: 'Forbidden' });
    task.status = status;
    await task.save();
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.updatePriority = async (req, res, next) => {
  try {
    const { priority } = req.body;
    if (!['low', 'medium', 'high'].includes(priority)) return res.status(400).json({ message: 'Invalid priority' });
    const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  if (!ensureOwnership(task, req.user)) return res.status(403).json({ message: 'Forbidden' });
    task.priority = priority;
    await task.save();
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (!ensureOwnership(task, req.user)) return res.status(403).json({ message: 'Forbidden' });
  // use deleteOne() on the document to remove it (remove() may be deprecated/absent)
  await task.deleteOne();
    res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
};
