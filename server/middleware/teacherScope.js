const Teacher = require('../models/Teacher');

/**
 * Resolves the authenticated teacher's profile once per request. Controllers use
 * req.teacherScopeId to enforce record ownership. Administrators deliberately
 * receive no scope so they retain institution-wide access.
 */
exports.applyTeacherScope = async (req, res, next) => {
  try {
    if (req.user.role === 'admin') return next();
    if (req.user.role !== 'teacher') return next();

    const teacher = await Teacher.findOne({ user: req.user._id }).select('_id');
    if (!teacher) return res.status(403).json({ message: 'Teacher profile not found' });

    req.teacherScopeId = teacher._id;
    next();
  } catch (error) {
    next(error);
  }
};
