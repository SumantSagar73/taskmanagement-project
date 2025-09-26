const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  // Debug: log the incoming Authorization header
  // (In production remove sensitive logging)
  // eslint-disable-next-line no-console
  console.log('Auth header:', authHeader);
  if (!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).json({ message: 'No token provided' });
  const token = authHeader.split(' ')[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'changeme');
    req.user = payload;
    next();
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Token verify error:', err.message);
    return res.status(401).json({ message: 'Invalid token' });
  }
};
