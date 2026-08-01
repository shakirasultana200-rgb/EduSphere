const jwt = require('jsonwebtoken');
const User = require('../models/User');
exports.protect = async (req, res, next) => { try { const token = req.headers.authorization?.replace('Bearer ', ''); if (!token) return res.status(401).json({ message: 'Authentication required' }); const decoded = jwt.verify(token, process.env.JWT_SECRET); const user = await User.findById(decoded.id); if (!user?.active) return res.status(401).json({ message: 'Account unavailable' }); req.user = user; next(); } catch { res.status(401).json({ message: 'Invalid or expired token' }); } };
exports.authorize = (...roles) => (req, res, next) => roles.includes(req.user.role) ? next() : res.status(403).json({ message: 'Insufficient permissions' });
