const express = require('express');
const router = express.Router();
const { registerUser, loginUser, loginAdmin, loginWorker, registerAdmin, registerSuperAdmin } = require('../controllers/authController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/super-admin/register', registerSuperAdmin);
router.post('/admin/register', protect, authorize('ADMIN'), registerAdmin);
router.post('/login', loginUser);
router.post('/admin/login', loginAdmin);
router.post('/worker/login', loginWorker);

module.exports = router;
