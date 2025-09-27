const User = require('../models/userModel');
const jwt = require('jsonwebtoken');

function generateToken(user) {
  const payload = { id: user._id, email: user.email, username: user.username, role: user.role };
  return jwt.sign(payload, process.env.JWT_SECRET || 'changeme', { expiresIn: '7d' });
}

exports.signup = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already in use' });
    const user = await User.create({ username, email, password });
    const token = generateToken(user);
  res.status(201).json({ token, user: { id: user._id, username: user.username, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const match = await user.comparePassword(password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });
    const token = generateToken(user);
  res.json({ token, user: { id: user._id, username: user.username, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
};
