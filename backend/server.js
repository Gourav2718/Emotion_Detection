const express = require('express');
const cors = require('cors');
const axios = require('axios');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Python Flask API URL
const PYTHON_API_URL = process.env.PYTHON_API_URL || 'http://localhost:5000';

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'EmoSense Backend'
  });
});

// Get supported emotions
app.get('/api/emotions', async (req, res) => {
  try {
    const response = await axios.get(`${PYTHON_API_URL}/emotions`);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching emotions:', error.message);
    res.status(500).json({
      error: 'Failed to fetch emotions from model service',
      details: error.message
    });
  }
});

// Predict emotion endpoint
app.post('/api/predict', async (req, res) => {
  try {
    const { text } = req.body;

    // Validate input
    if (!text) {
      return res.status(400).json({
        error: 'Text is required',
        message: 'Please provide text for emotion analysis'
      });
    }

    if (typeof text !== 'string') {
      return res.status(400).json({
        error: 'Invalid input type',
        message: 'Text must be a string'
      });
    }

    if (text.trim().length === 0) {
      return res.status(400).json({
        error: 'Empty text',
        message: 'Text cannot be empty'
      });
    }

    if (text.length > 1000) {
      return res.status(400).json({
        error: 'Text too long',
        message: 'Text must be less than 1000 characters'
      });
    }

    // Call Python Flask API
    const response = await axios.post(`${PYTHON_API_URL}/predict`, {
      text: text.trim()
    }, {
      timeout: 10000, // 10 second timeout
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // Add timestamp to response
    const responseData = {
      ...response.data,
      timestamp: new Date().toISOString(),
      input_text: text.trim()
    };

    res.json(responseData);

  } catch (error) {
    console.error('Prediction error:', error.message);

    if (error.code === 'ECONNREFUSED') {
      return res.status(503).json({
        error: 'Model service unavailable',
        message: 'The emotion detection model is not running. Please try again later.'
      });
    }

    if (error.code === 'ECONNABORTED') {
      return res.status(504).json({
        error: 'Request timeout',
        message: 'The prediction request took too long. Please try again.'
      });
    }

    if (error.response) {
      // The Python API returned an error
      return res.status(error.response.status).json({
        error: 'Model prediction failed',
        message: error.response.data.error || 'Unknown model error'
      });
    }

    res.status(500).json({
      error: 'Internal server error',
      message: 'An unexpected error occurred during prediction'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: 'An unexpected error occurred'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: 'The requested endpoint does not exist'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 EmoSense Backend Server running on port ${PORT}`);
  console.log(`📡 Python API URL: ${PYTHON_API_URL}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  process.exit(0);
});
