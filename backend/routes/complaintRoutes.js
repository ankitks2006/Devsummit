const express = require('express');
const router = express.Router();
const { 
  createComplaint, 
  getUserComplaints, 
  getSystemComplaints,
  getWorkerComplaints,
  assignWorker,
  updateStatusAndProof
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/', protect, authorize('USER'), upload.single('image'), createComplaint);
router.get('/my-complaints', protect, authorize('USER'), getUserComplaints);

// Admin Routes for complaints
router.get('/system-complaints', protect, authorize('ADMIN'), getSystemComplaints);
router.put('/:id/assign', protect, authorize('ADMIN'), assignWorker);

// Worker Routes for complaints
router.get('/worker-complaints', protect, authorize('WORKER'), getWorkerComplaints);
router.put('/:id/status', protect, authorize('WORKER'), upload.single('proofImage'), updateStatusAndProof);

module.exports = router;
