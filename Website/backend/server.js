const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
  res.send('Smart Waste Management API is running');
});


app.post('/api/upload', (req, res) => {
  // Simulate AI Classification Delay
  setTimeout(() => {
    res.json({
      success: true,
      message: 'Images classified successfully',
      results: [
        { id: 1, image: 'plastic_bottles.jpg', category: 'Plastic', confidence: 96, suggestion: 'Recycle in Blue Bin' },
        { id: 2, image: 'food_waste.jpg', category: 'Organic', confidence: 93, suggestion: 'Compost Recommended' }
      ]
    });
  }, 2000);
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (email && password) {
    res.json({ success: true, token: 'mock-jwt-token-123', user: { name: 'Rahul Kumar', email } });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

const PORT = process.env.PORT || 5000;
// const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    // Start server anyway for UI demonstration purposes even if MongoDB fails
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} (without MongoDB)`);
    });
  });
