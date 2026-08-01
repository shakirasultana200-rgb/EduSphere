const mongoose = require('mongoose');
module.exports = mongoose.model('Attendance', new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher', required: true },
  subject: { type: String, required: true, trim: true },
  date: { type: Date, required: true },
  status: { type: String, enum: ['present', 'absent', 'late'], required: true }
}, { timestamps: true, indexes: [{ fields: { student: 1, subject: 1, date: 1 }, options: { unique: true } }] }));
