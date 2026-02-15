require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import routes
const movieRoutes = require('./routes/movieRoutes');
const favoriteRoutes = require('./routes/favoriteRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection with fallback
let mongoConnected = false;

mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/movie-picker', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
  })
  .then(() => {
    mongoConnected = true;
    console.log('✅ Connected to MongoDB');
  })
  .catch((error) => {
    console.log('⚠️  MongoDB not available - using in-memory database');
    console.log('📍 Reason:', error.message);
  });

// Routes
app.use('/api/movies', movieRoutes);
app.use('/api/favorites', favoriteRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'Server is running',
    database: mongoConnected ? 'MongoDB' : 'In-Memory Storage'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal server error',
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
