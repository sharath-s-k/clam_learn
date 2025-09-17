const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const ScreeningResult = require('../models/ScreeningResult');
const { auth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/user/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json({ user });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/user/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', [
  auth,
  body('firstName').optional().trim().isLength({ min: 1 }).withMessage('First name cannot be empty'),
  body('lastName').optional().trim().isLength({ min: 1 }).withMessage('Last name cannot be empty'),
  body('email').optional().isEmail().normalizeEmail().withMessage('Please enter a valid email'),
  body('dateOfBirth').optional().isISO8601().withMessage('Please enter a valid date of birth'),
  body('gender').optional().isIn(['male', 'female', 'other', 'prefer_not_to_say']).withMessage('Please select a valid gender')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { firstName, lastName, email, dateOfBirth, gender } = req.body;
    const userId = req.user._id;

    // Check if email is being changed and if it's already taken
    if (email && email !== req.user.email) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'Email already exists' });
      }
    }

    const updateData = {};
    if (firstName) updateData.firstName = firstName;
    if (lastName) updateData.lastName = lastName;
    if (email) updateData.email = email;
    if (dateOfBirth) updateData.dateOfBirth = dateOfBirth;
    if (gender) updateData.gender = gender;

    const user = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      message: 'Profile updated successfully',
      user
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/user/dashboard
// @desc    Get user dashboard data
// @access  Private
router.get('/dashboard', auth, async (req, res) => {
  try {
    const userId = req.user._id;

    // Get recent screening results
    const recentResults = await ScreeningResult.find({ userId })
      .sort({ completedAt: -1 })
      .limit(5)
      .select('screeningType riskLevel percentageScore completedAt');

    // Get screening statistics
    const totalScreenings = await ScreeningResult.countDocuments({ userId });
    const asdScreenings = await ScreeningResult.countDocuments({ 
      userId, 
      screeningType: 'asd' 
    });
    const dyslexiaScreenings = await ScreeningResult.countDocuments({ 
      userId, 
      screeningType: 'dyslexia' 
    });

    // Get risk level distribution
    const riskDistribution = await ScreeningResult.aggregate([
      { $match: { userId } },
      { $group: { _id: '$riskLevel', count: { $sum: 1 } } }
    ]);

    res.json({
      user: {
        id: req.user._id,
        firstName: req.user.firstName,
        lastName: req.user.lastName,
        email: req.user.email
      },
      statistics: {
        totalScreenings,
        asdScreenings,
        dyslexiaScreenings,
        riskDistribution
      },
      recentResults
    });
  } catch (error) {
    console.error('Get dashboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/user/screening-history
// @desc    Get user's complete screening history
// @access  Private
router.get('/screening-history', auth, async (req, res) => {
  try {
    const { type, page = 1, limit = 10 } = req.query;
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
    console.error('Get screening history error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/user/account
// @desc    Delete user account
// @access  Private
router.delete('/account', auth, async (req, res) => {
  try {
    const userId = req.user._id;

    // Delete user's screening results
    await ScreeningResult.deleteMany({ userId });

    // Delete user account
    await User.findByIdAndDelete(userId);

    res.json({ message: 'Account deleted successfully' });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;