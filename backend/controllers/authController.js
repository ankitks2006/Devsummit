const User = require('../models/User');
const Admin = require('../models/Admin');
const Worker = require('../models/Worker');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET || 'secret', { expiresIn: '30d' });
};

// Generic Auth Setup
exports.registerUser = async (req, res) => {
  const { name, email, password, phone } = req.body;
  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'User already exists' });
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword, phone });
    // Don't send token here, let them login
    res.status(201).json({ message: 'User registered' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.registerAdmin = async (req, res) => {
  const { name, email, password, systemType, level, orgCode } = req.body;
  try {
    const exists = await Admin.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Admin already exists' });
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Determine creation permissions based on current admin level
    let createdBy = null;
    let newLevel = level;
    
    if (req.user) {
      // If creating through authenticated endpoint, use parent hierarchy
      createdBy = req.user._id;
      
      // Validate level creation: Super Admin (0) can create Level 1, Level 1 can create Level 2, Level 2 can create Level 3
      const currentLevel = req.user.level;
      if (currentLevel === 0 && level !== 1) {
        return res.status(400).json({ message: 'Super Admin can only create Level 1 Admins' });
      }
      if (currentLevel === 1 && level !== 2) {
        return res.status(400).json({ message: 'Level 1 Admin can only create Level 2 Admins' });
      }
      if (currentLevel === 2 && level !== 3) {
        return res.status(400).json({ message: 'Level 2 Admin can only create Level 3 Admins' });
      }
    } else if (!level && level !== 0) {
      // If no level specified and not creating through auth, default to Level 3
      newLevel = 3;
    }
    
    const admin = await Admin.create({ 
      name, 
      email, 
      password: hashedPassword, 
      systemType: systemType || 'GOV', 
      level: newLevel, 
      orgCode,
      createdBy 
    });
    res.status(201).json({ message: 'Admin registered successfully', adminId: admin._id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Register first Super Admin (only one should exist in system)
exports.registerSuperAdmin = async (req, res) => {
  const { name, email, password, systemType } = req.body;
  try {
    // Check if super admin already exists
    const existingSuper = await Admin.findOne({ level: 0 });
    if (existingSuper) {
      return res.status(400).json({ message: 'Super Admin already exists. Please contact system administrator.' });
    }
    
    const exists = await Admin.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Admin already exists' });
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = await Admin.create({ 
      name, 
      email, 
      password: hashedPassword, 
      systemType: systemType || 'GOV', 
      level: 0, // Super Admin
      orgCode: 'SUPER' // Special org code for super admin
    });
    res.status(201).json({ message: 'Super Admin registered successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({ token: generateToken(user._id, 'USER'), user: { _id: user._id, name: user.name, email: user.email, points: user.points, role: 'USER' } });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.loginAdmin = async (req, res) => {
    const { email, password } = req.body;
    try {
      const admin = await Admin.findOne({ email });
      if (admin && (await bcrypt.compare(password, admin.password))) {
        res.json({ token: generateToken(admin._id, 'ADMIN'), user: { _id: admin._id, name: admin.name, email: admin.email, phone: admin.phone, systemType: admin.systemType, level: admin.level, role: 'ADMIN', orgCode: admin.orgCode } });
      } else {
        res.status(401).json({ message: 'Invalid credentials' });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
};

exports.loginWorker = async (req, res) => {
    const { email, password } = req.body;
    try {
      const worker = await Worker.findOne({ email });
      if (worker && (await bcrypt.compare(password, worker.password))) {
        res.json({ token: generateToken(worker._id, 'WORKER'), user: { _id: worker._id, name: worker.name, email: worker.email, phone: worker.phone, systemType: worker.systemType, role: 'WORKER', orgCode: worker.orgCode } });
      } else {
        res.status(401).json({ message: 'Invalid credentials' });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
};
