const SystemCode = require('../models/SystemCode');

exports.createCode = async (req, res) => {
  try {
    const { systemType, name, code } = req.body;
    const sysCode = await SystemCode.create({ systemType, name, code });
    res.status(201).json(sysCode);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCodes = async (req, res) => {
  try {
    const codes = await SystemCode.find();
    res.json(codes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
