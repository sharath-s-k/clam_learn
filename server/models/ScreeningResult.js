const mongoose = require('mongoose');

const screeningResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  screeningType: {
    type: String,
    enum: ['asd', 'dyslexia'],
    required: true
  },
  responses: [{
    questionId: {
      type: String,
      required: true
    },
    question: {
      type: String,
      required: true
    },
    answer: {
      type: mongoose.Schema.Types.Mixed,
      required: true
    },
    score: {
      type: Number,
      required: true
    }
  }],
  totalScore: {
    type: Number,
    required: true
  },
  maxPossibleScore: {
    type: Number,
    required: true
  },
  percentageScore: {
    type: Number,
    required: true
  },
  riskLevel: {
    type: String,
    enum: ['low', 'moderate', 'high'],
    required: true
  },
  recommendations: [{
    type: String
  }],
  completedAt: {
    type: Date,
    default: Date.now
  },
  metadata: {
    userAgent: String,
    ipAddress: String,
    sessionDuration: Number // in minutes
  }
}, {
  timestamps: true
});

// Index for efficient queries
screeningResultSchema.index({ userId: 1, screeningType: 1, completedAt: -1 });

module.exports = mongoose.model('ScreeningResult', screeningResultSchema);

