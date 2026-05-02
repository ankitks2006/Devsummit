const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  image: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  location: {
    lat: { type: Number },
    lng: { type: Number }
  },
  systemType: { type: String, enum: ['GOV', 'ORG', 'UNI'], default: 'GOV' },
  orgCode: { type: String },
  status: { type: String, enum: ['Pending', 'Assigned', 'In Progress', 'Resolved', 'Escalated'], default: 'Pending' },
  assignedWorkerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Worker' },
  proofImage: { type: String }, // Required when resolving
  adminLevel: { type: Number, default: 3 }, // Assume 3 is lowest, 1 is highest
  timeline: [{
    status: String,
    timestamp: { type: Date, default: Date.now },
    notes: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Complaint', ComplaintSchema);
