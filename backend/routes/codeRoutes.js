const express = require('express');
const router = express.Router();
const { createCode, getCodes } = require('../controllers/codeController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('ADMIN'), createCode);
router.get('/', getCodes); // Public so users can see codes

module.exports = router;
