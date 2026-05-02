const Complaint = require('../models/Complaint');
const SystemCode = require('../models/SystemCode');
const User = require('../models/User');
const { getIo } = require('../sockets/socket');

exports.createComplaint = async (req, res) => {
  try {
    const { category, description, lat, lng, uniCode, orgCode } = req.body;
    let systemType = 'GOV';
    let codeToSave = null;

    const providedCode = uniCode || orgCode;
    if (providedCode) {
      codeToSave = providedCode; // always save it
      const exists = await SystemCode.findOne({ code: providedCode });
      if (exists) { 
        systemType = exists.systemType; 
      }
    }

    const complaint = new Complaint({
      userId: req.user.id,
      image: req.file ? `/uploads/${req.file.filename}` : '',
      category,
      description,
      location: { lat: Number(lat), lng: Number(lng) },
      systemType,
      orgCode: codeToSave,
      timeline: [{ status: 'Pending', notes: 'Complaint submitted' }]
    });

    await complaint.save();
    
    // Update user complaint count
    await User.findByIdAndUpdate(req.user.id, { $inc: { complaintsCount: 1 } });

    getIo().emit('complaintCreated', { complaintId: complaint._id, systemType });

    res.status(201).json(complaint);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUserComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ userId: req.user.id }).sort('-createdAt');
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSystemComplaints = async (req, res) => {
  try {
    // Admin only sees their systemType and orgCode rules apply
    let query = {};
    if (req.user.role === 'ADMIN' && req.user.orgCode) {
      query.orgCode = req.user.orgCode;
    } else {
      query.systemType = req.user.systemType;
    }
    // And restrict by level? For now, we can just return all for that admin's system
    // The rules say: level 3 sees level 3 complaints only? Actually "escalate one level up" implies Area Admin (L3) default.
    // Let's filter by adminLevel >= req.user.level (So a higher level 1 admin can see level 1, 2, 3. Low admin L3 only sees L3)
    query.adminLevel = { $gte: req.user.level };

    const complaints = await Complaint.find(query).populate('userId', 'name email').sort('-createdAt');
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getWorkerComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ assignedWorkerId: req.user.id }).populate('userId', 'name').sort('-createdAt');
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.assignWorker = async (req, res) => {
  try {
    const { workerId } = req.body;
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
    
    complaint.assignedWorkerId = workerId;
    complaint.status = 'Assigned';
    complaint.timeline.push({ status: 'Assigned', notes: `Assigned to worker ${workerId}` });
    await complaint.save();

    getIo().emit('complaintAssigned', { complaintId: complaint._id, workerId });
    res.json(complaint);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateStatusAndProof = async (req, res) => {
  try {
    const { status } = req.body;
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

    // Validate worker 
    if (complaint.assignedWorkerId.toString() !== req.user.id) {
       return res.status(403).json({ message: 'Unauthorized' });
    }

    if (status === 'Resolved') {
      if (!req.file) {
        return res.status(400).json({ message: 'Proof image is required to resolve complaint' });
      }
      complaint.proofImage = `/uploads/${req.file.filename}`;
      // Give points to user
      await User.findByIdAndUpdate(complaint.userId, { $inc: { points: 50 } });
    }

    complaint.status = status;
    complaint.timeline.push({ status, notes: `Status changed to ${status}` });
    await complaint.save();

    getIo().emit('statusUpdated', { complaintId: complaint._id, status });
    if(status === 'Resolved') {
      getIo().emit('proofUploaded', { complaintId: complaint._id });
    }

    res.json(complaint);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
