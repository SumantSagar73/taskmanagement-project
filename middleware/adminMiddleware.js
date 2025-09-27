const User = require('../models/userModel');

module.exports = function (req, res, next) {
  // authMiddleware should already set req.user
  if (!req.user) return res.status(401).json({ message: 'No user in request' });
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });
  next();
}
