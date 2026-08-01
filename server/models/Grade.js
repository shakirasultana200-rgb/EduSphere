const mongoose = require('mongoose');
const gradeSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher', required: true },
  subject: { type: String, required: true, trim: true },
  assessment: { type: String, required: true, trim: true },
  marks: { type: Number, required: true, min: 0 },
  totalMarks: { type: Number, required: true, min: 1 },
  percentage: Number,
  letterGrade: String
}, { timestamps: true });
gradeSchema.pre('validate', function(next) { this.percentage = Math.round((this.marks / this.totalMarks) * 10000) / 100; this.letterGrade = this.percentage >= 80 ? 'A+' : this.percentage >= 70 ? 'A' : this.percentage >= 60 ? 'A-' : this.percentage >= 50 ? 'B' : this.percentage >= 40 ? 'C' : 'F'; next(); });
module.exports = mongoose.model('Grade', gradeSchema);
