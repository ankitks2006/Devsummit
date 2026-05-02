const mongoose = require('mongoose');

const AdminSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  systemType: { type: String, enum: ['GOV', 'ORG', 'UNI'], default: 'GOV' },
  level: { type: Number, default: 1 }, // 0=Super Admin (creates orgs), 1=Level 1 (City/Branch), 2=Level 2 (Area/Dept), 3=Level 3 ( receives complaints)
  role: { type: String, default: 'ADMIN' },
  orgCode: { type: String }, // optional, for ORG/UNI
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' }, // parent admin who created this admin
}, { timestamps: true });

module.exports = mongoose.model('Admin', AdminSchema);
