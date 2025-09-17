const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const screeningRoutes = require('./routes/screening');
const userRoutes = require('./routes/user');

const app = express();
// Trust proxy for correct rate limiting
app.set('trust proxy', 1);

// ---------------- Security middleware ----------------
app.use(helmet());

// ---------------- Rate limiting ----------------
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// ---------------- CORS configuration ----------------
app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? ['https://yourdomain.com']
    : ['http://localhost:3000'],
  credentials: true
}));

// ---------------- Body parsing middleware ----------------
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ---------------- Database connection ----------------
mongoose.connect(process.env.DB_URL || 'mongodb://localhost:27017/screening_system')
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ---------------- Routes ----------------
app.use('/api/auth', authRoutes);
app.use('/api/screening', screeningRoutes);
app.use('/api/user', userRoutes);

// ---------------- Health check endpoint ----------------
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// ---------------- Error handling middleware ----------------
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// ---------------- 404 handler ----------------
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// ---------------- Start Server ----------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});
