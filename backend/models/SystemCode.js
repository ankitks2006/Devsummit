const mongoose = require('mongoose');

const SystemCodeSchema = new mongoose.Schema({
  systemType: { type: String, enum: ['ORG', 'UNI'], required: true },
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true }, // The routing code
}, { timestamps: true });

module.exports = mongoose.model('SystemCode', SystemCodeSchema);
