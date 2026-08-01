const mongoose = require('mongoose');
module.exports = mongoose.model('Teacher', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  teacherId: { type: String, required: true, unique: true, uppercase: true },
  department: { type: String, required: true },
  designation: { type: String, default: 'Lecturer' },
  subjects: [{ type: String, trim: true }]
}, { timestamps: true }));
