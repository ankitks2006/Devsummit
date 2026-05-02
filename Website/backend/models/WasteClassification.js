const mongoose = require('mongoose');

const wasteClassificationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false // Optional for now
  },
  image: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Plastic', 'Paper', 'Organic', 'Metal', 'Glass', 'E-Waste', 'Others'],
    required: true
  },
  confidence: {
    type: Number,
    required: true
  },
  suggestion: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('WasteClassification', wasteClassificationSchema);
