const mongoose = require('mongoose');

const WorkerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  systemType: { type: String, enum: ['GOV', 'ORG', 'UNI'], default: 'GOV' },
  orgCode: { type: String },
  assignedComplaints: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Complaint' }]
}, { timestamps: true });

module.exports = mongoose.model('Worker', WorkerSchema);
