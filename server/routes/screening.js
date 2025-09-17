const express = require('express');
const { body, validationResult } = require('express-validator');
const ScreeningResult = require('../models/ScreeningResult');
const ScreeningQuestion = require('../models/ScreeningQuestion');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/screening/questions/:type
// @desc    Get screening questions by type
// @access  Private
router.get('/questions/:type', async (req, res) => {
  try {
    const { type } = req.params;
    
    if (!['asd', 'dyslexia'].includes(type)) {
      return res.status(400).json({ message: 'Invalid screening type' });
    }

    const questions = await ScreeningQuestion.find({
      screeningType: type,
      isActive: true
    }).sort({ order: 1 });

    res.json({ questions });
  } catch (error) {
    console.error('Get questions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/screening/submit
// @desc    Submit screening responses
// @access  Private
router.post('/submit', [
  auth,
  body('screeningType').isIn(['asd', 'dyslexia']).withMessage('Invalid screening type'),
  body('responses').isArray({ min: 1 }).withMessage('Responses are required'),
  body('responses.*.questionId').notEmpty().withMessage('Question ID is required'),
  body('responses.*.answer').notEmpty().withMessage('Answer is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { screeningType, responses, metadata } = req.body;
    const userId = req.user._id;

    // Get questions for scoring
    const questions = await ScreeningQuestion.find({
      screeningType,
      isActive: true
    });

    const questionMap = new Map();
    questions.forEach(q => questionMap.set(q.questionId, q));

    // Process responses and calculate scores
    let totalScore = 0;
    let maxPossibleScore = 0;
    const processedResponses = [];

    for (const response of responses) {
      const question = questionMap.get(response.questionId);
      if (!question) {
        return res.status(400).json({ 
          message: `Question not found: ${response.questionId}` 
        });
      }

      let score = 0;
      
      // Calculate score based on question type
      if (question.questionType === 'multiple_choice') {
        const option = question.options.find(opt => opt.value === response.answer);
        score = option ? option.score : 0;
      } else if (question.questionType === 'likert_scale') {
        score = parseInt(response.answer) || 0;
      } else if (question.questionType === 'yes_no') {
        score = response.answer === 'yes' ? 1 : 0;
      }

      processedResponses.push({
        questionId: response.questionId,
        question: question.question,
        answer: response.answer,
        score
      });

      totalScore += score;
      if (question.questionType === 'likert_scale') {
        maxPossibleScore += 5;
      } else if (question.questionType === 'multiple_choice') {
        // Use the highest score among options
        const maxOptionScore = question.options.reduce((max, opt) => Math.max(max, opt.score || 0), 0);
        maxPossibleScore += maxOptionScore;
      } else {
        maxPossibleScore += 1;
      }
    }

    // Calculate percentage and risk level
    const percentageScore = maxPossibleScore > 0 ? (totalScore / maxPossibleScore) * 100 : 0;
    
    let riskLevel = 'low';
    if (screeningType === 'asd') {
      if (percentageScore >= 70) riskLevel = 'high';
      else if (percentageScore >= 40) riskLevel = 'moderate';
    } else if (screeningType === 'dyslexia') {
      if (percentageScore >= 60) riskLevel = 'high';
      else if (percentageScore >= 30) riskLevel = 'moderate';
    }

    // Generate recommendations
    const recommendations = generateRecommendations(screeningType, riskLevel, percentageScore);

    // Save screening result
    const screeningResult = new ScreeningResult({
      userId,
      screeningType,
      responses: processedResponses,
      totalScore,
      maxPossibleScore,
      percentageScore,
      riskLevel,
      recommendations,
      metadata
    });

    await screeningResult.save();

    // Update user's screening history
    await User.findByIdAndUpdate(userId, {
      $push: { screeningHistory: screeningResult._id }
    });

    res.status(201).json({
      message: 'Screening completed successfully',
      result: {
        id: screeningResult._id,
        screeningType,
        maxPossibleScore,
        totalScore,
        percentageScore,
        riskLevel,
        recommendations,
        completedAt: screeningResult.completedAt
      }
    });
  } catch (error) {
    console.error('Submit screening error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/screening/results
// @desc    Get user's screening results
// @access  Private
router.get('/results', auth, async (req, res) => {
  try {
    const { type, limit = 10, page = 1 } = req.query;
    const userId = req.user._id;

    const query = { userId };
    if (type && ['asd', 'dyslexia'].includes(type)) {
      query.screeningType = type;
    }

    const results = await ScreeningResult.find(query)
      .sort({ completedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-responses'); // Exclude detailed responses for list view

    const total = await ScreeningResult.countDocuments(query);

    res.json({
      results,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get results error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/screening/results/:id
// @desc    Get specific screening result
// @access  Private
router.get('/results/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const result = await ScreeningResult.findOne({
      _id: id,
      userId
    });

    if (!result) {
      return res.status(404).json({ message: 'Screening result not found' });
    }

    res.json({ result });
  } catch (error) {
    console.error('Get result error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Helper function to generate recommendations
function generateRecommendations(screeningType, riskLevel, percentageScore) {
  const recommendations = [];

  if (screeningType === 'asd') {
    if (riskLevel === 'high') {
      recommendations.push(
        'Consider consulting with a developmental pediatrician or autism specialist',
        'Early intervention services may be beneficial',
        'Discuss findings with your healthcare provider'
      );
    } else if (riskLevel === 'moderate') {
      recommendations.push(
        'Monitor developmental milestones closely',
        'Consider a follow-up assessment in 3-6 months',
        'Discuss concerns with your pediatrician'
      );
    } else {
      recommendations.push(
        'Continue monitoring typical development',
        'Regular pediatric check-ups are recommended'
      );
    }
  } else if (screeningType === 'dyslexia') {
    if (riskLevel === 'high') {
      recommendations.push(
        'Consider a comprehensive educational assessment',
        'Discuss with school about potential accommodations',
        'Explore specialized reading programs'
      );
    } else if (riskLevel === 'moderate') {
      recommendations.push(
        'Monitor reading and writing skills closely',
        'Consider additional reading support',
        'Discuss with teachers about observations'
      );
    } else {
      recommendations.push(
        'Continue with regular literacy activities',
        'Monitor for any emerging difficulties'
      );
    }
  }

  return recommendations;
}

module.exports = router;

