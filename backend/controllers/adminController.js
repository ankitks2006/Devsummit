const Admin = require('../models/Admin');
const Worker = require('../models/Worker');
const Complaint = require('../models/Complaint');
const bcrypt = require('bcryptjs');

exports.createWorker = async (req, res) => {
  try {
    // Only Level 3 admins can create workers
    if (req.user.level !== 3) {
      return res.status(403).json({ message: 'Only Level 3 admins can create workers' });
    }
    
    const { name, email, password, phone } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const worker = await Worker.create({
      name, email, password: hashedPassword, phone,
      systemType: req.user.systemType,
      orgCode: req.user.orgCode,
      createdBy: req.user._id
    });
    res.status(201).json(worker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getWorkers = async (req, res) => {
  try {
    const workers = await Worker.find({ 
      systemType: req.user.systemType,
      ...(req.user.orgCode && { orgCode: req.user.orgCode })
    }).select('-password');
    res.json(workers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createSubAdmin = async (req, res) => {
  try {
    const { name, email, password, systemType, level, orgCode } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Validate level creation permissions
    const currentLevel = req.user.level;
    let allowedLevel;
    
    if (currentLevel === 0) allowedLevel = 1;
    else if (currentLevel === 1) allowedLevel = 2;
    else if (currentLevel === 2) allowedLevel = 3;
    else return res.status(403).json({ message: 'Cannot create sub-admins at your level' });
    
    if (level !== allowedLevel) {
      return res.status(400).json({ message: `You can only create Level ${allowedLevel} admins` });
    }
    
    const admin = await Admin.create({
      name, email, password: hashedPassword, systemType, level, orgCode,
      createdBy: req.user._id
    });
    
    res.status(201).json({ message: `${level} admin created successfully`, adminId: admin._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSubAdmins = async (req, res) => {
  try {
    // Get sub-admins one level below current user
    const currentLevel = req.user.level;
    let targetLevel;
    
    if (currentLevel === 0) targetLevel = 1;
    else if (currentLevel === 1) targetLevel = 2;
    else if (currentLevel === 2) targetLevel = 3;
    else return res.status(403).json({ message: 'Cannot view sub-admins at your level' });
    
    const subAdmins = await Admin.find({
      level: targetLevel,
      systemType: req.user.systemType,
      ...(req.user.orgCode && { orgCode: req.user.orgCode })
    }).select('-password');
    
    res.json(subAdmins);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrganizationStats = async (req, res) => {
  try {
    const filter = {
      systemType: req.user.systemType,
      ...(req.user.orgCode && { orgCode: req.user.orgCode })
    };
    
    const [totalComplaints, pendingComplaints, resolvedComplaints, totalWorkers, totalAdmins] = await Promise.all([
      Complaint.countDocuments(filter),
      Complaint.countDocuments({ ...filter, status: 'Pending' }),
      Complaint.countDocuments({ ...filter, status: 'Resolved' }),
      Worker.countDocuments(filter),
      Admin.countDocuments({ ...filter, role: 'ADMIN' })
    ]);
    
    res.json({
      totalComplaints,
      pendingComplaints,
      resolvedComplaints,
      totalWorkers,
      totalAdmins
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
