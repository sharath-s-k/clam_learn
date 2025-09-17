const mongoose = require('mongoose');

const screeningQuestionSchema = new mongoose.Schema({
  screeningType: {
    type: String,
    enum: ['asd', 'dyslexia'],
    required: true
  },
  category: {
    type: String,
    required: true
  },
  questionId: {
    type: String,
    required: true,
    unique: true
  },
  question: {
    type: String,
    required: true
  },
  questionType: {
    type: String,
    enum: ['multiple_choice', 'likert_scale', 'yes_no', 'text'],
    required: true
  },
  options: [{
    value: String,
    label: String,
    score: Number
  }],
  scoring: {
    type: Map,
    of: Number
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    required: true
  },
  ageGroup: {
    min: Number,
    max: Number
  },
  description: String,
  instructions: String
}, {
  timestamps: true
});

// Index for efficient queries
screeningQuestionSchema.index({ screeningType: 1, isActive: 1, order: 1 });

module.exports = mongoose.model('ScreeningQuestion', screeningQuestionSchema);

