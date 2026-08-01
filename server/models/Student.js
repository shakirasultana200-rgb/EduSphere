const mongoose = require('mongoose');
module.exports = mongoose.model('Student', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  studentId: { type: String, required: true, unique: true, uppercase: true },
  department: { type: String, required: true, trim: true },
  semester: { type: Number, required: true, min: 1, max: 12 },
  section: { type: String, required: true, trim: true },
  dateOfBirth: Date,
  address: String
}, { timestamps: true }));
