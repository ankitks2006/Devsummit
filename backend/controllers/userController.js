const User = require('../models/User');

exports.getLeaderboard = async (req, res) => {
  try {
    // Sort by points descending
    const users = await User.find().sort({ points: -1 }).select('name points complaintsCount').limit(50);
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
