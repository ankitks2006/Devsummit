const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');
const { createWorker, getWorkers, createSubAdmin, getSubAdmins, getOrganizationStats } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/workers', protect, authorize('ADMIN'), createWorker);
router.get('/workers', protect, authorize('ADMIN'), getWorkers);

// Sub-admin creation (hierarchical)
router.post('/sub-admin', protect, authorize('ADMIN'), createSubAdmin);
router.get('/sub-admins', protect, authorize('ADMIN'), getSubAdmins);

// Get org stats for dashboard
router.get('/stats', protect, authorize('ADMIN'), getOrganizationStats);

// Check if super admin exists (public endpoint)
router.get('/check-super-admin', async (req, res) => {
  try {
    const superAdmin = await Admin.findOne({ level: 0 });
    res.json({ exists: !!superAdmin });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
