const mongoose = require('mongoose');
const ScreeningQuestion = require('../models/ScreeningQuestion');
require('dotenv').config();

const asdQuestions = [
  {
    screeningType: 'asd',
    category: 'Social Communication',
    questionId: 'asd_social_1',
    question: 'Does your child make eye contact when you speak to them?',
    questionType: 'multiple_choice',
    options: [
      { value: 'always', label: 'Always', score: 0 },
      { value: 'often', label: 'Often', score: 1 },
      { value: 'sometimes', label: 'Sometimes', score: 2 },
      { value: 'rarely', label: 'Rarely', score: 3 },
      { value: 'never', label: 'Never', score: 4 }
    ],
    order: 1,
    ageGroup: { min: 2, max: 18 }
  },
  {
    screeningType: 'asd',
    category: 'Social Communication',
    questionId: 'asd_social_2',
    question: 'How well does your child respond to their name being called?',
    questionType: 'multiple_choice',
    options: [
      { value: 'always', label: 'Always responds', score: 0 },
      { value: 'often', label: 'Often responds', score: 1 },
      { value: 'sometimes', label: 'Sometimes responds', score: 2 },
      { value: 'rarely', label: 'Rarely responds', score: 3 },
      { value: 'never', label: 'Never responds', score: 4 }
    ],
    order: 2,
    ageGroup: { min: 2, max: 18 }
  },
  {
    screeningType: 'asd',
    category: 'Repetitive Behaviors',
    questionId: 'asd_repetitive_1',
    question: 'Does your child engage in repetitive movements (hand flapping, rocking, spinning)?',
    questionType: 'multiple_choice',
    options: [
      { value: 'never', label: 'Never', score: 0 },
      { value: 'rarely', label: 'Rarely', score: 1 },
      { value: 'sometimes', label: 'Sometimes', score: 2 },
      { value: 'often', label: 'Often', score: 3 },
      { value: 'always', label: 'Always', score: 4 }
    ],
    order: 3,
    ageGroup: { min: 2, max: 18 }
  },
  {
    screeningType: 'asd',
    category: 'Sensory Processing',
    questionId: 'asd_sensory_1',
    question: 'How does your child react to loud noises or bright lights?',
    questionType: 'multiple_choice',
    options: [
      { value: 'no_reaction', label: 'No unusual reaction', score: 0 },
      { value: 'mild_reaction', label: 'Mild discomfort', score: 1 },
      { value: 'moderate_reaction', label: 'Moderate distress', score: 2 },
      { value: 'severe_reaction', label: 'Severe distress', score: 3 },
      { value: 'extreme_reaction', label: 'Extreme distress', score: 4 }
    ],
    order: 4,
    ageGroup: { min: 2, max: 18 }
  },
  {
    screeningType: 'asd',
    category: 'Communication',
    questionId: 'asd_communication_1',
    question: 'How would you describe your child\'s ability to express their needs and wants?',
    questionType: 'multiple_choice',
    options: [
      { value: 'excellent', label: 'Excellent verbal communication', score: 0 },
      { value: 'good', label: 'Good verbal communication', score: 1 },
      { value: 'limited', label: 'Limited verbal communication', score: 2 },
      { value: 'minimal', label: 'Minimal verbal communication', score: 3 },
      { value: 'none', label: 'No verbal communication', score: 4 }
    ],
    order: 5,
    ageGroup: { min: 2, max: 18 }
  }
];

const dyslexiaQuestions = [
  {
    screeningType: 'dyslexia',
    category: 'Reading Skills',
    questionId: 'dyslexia_reading_1',
    question: 'How would you rate your child\'s reading fluency compared to their peers?',
    questionType: 'multiple_choice',
    options: [
      { value: 'above_average', label: 'Above average', score: 0 },
      { value: 'average', label: 'Average', score: 1 },
      { value: 'below_average', label: 'Below average', score: 2 },
      { value: 'significantly_below', label: 'Significantly below average', score: 3 },
      { value: 'struggles_severely', label: 'Struggles severely', score: 4 }
    ],
    order: 1,
    ageGroup: { min: 6, max: 18 }
  },
  {
    screeningType: 'dyslexia',
    category: 'Reading Skills',
    questionId: 'dyslexia_reading_2',
    question: 'Does your child frequently skip or add words when reading aloud?',
    questionType: 'multiple_choice',
    options: [
      { value: 'never', label: 'Never', score: 0 },
      { value: 'rarely', label: 'Rarely', score: 1 },
      { value: 'sometimes', label: 'Sometimes', score: 2 },
      { value: 'often', label: 'Often', score: 3 },
      { value: 'always', label: 'Always', score: 4 }
    ],
    order: 2,
    ageGroup: { min: 6, max: 18 }
  },
  {
    screeningType: 'dyslexia',
    category: 'Writing Skills',
    questionId: 'dyslexia_writing_1',
    question: 'How would you describe your child\'s spelling ability?',
    questionType: 'multiple_choice',
    options: [
      { value: 'excellent', label: 'Excellent speller', score: 0 },
      { value: 'good', label: 'Good speller', score: 1 },
      { value: 'average', label: 'Average speller', score: 2 },
      { value: 'poor', label: 'Poor speller', score: 3 },
      { value: 'very_poor', label: 'Very poor speller', score: 4 }
    ],
    order: 3,
    ageGroup: { min: 6, max: 18 }
  },
  {
    screeningType: 'dyslexia',
    category: 'Writing Skills',
    questionId: 'dyslexia_writing_2',
    question: 'Does your child have difficulty organizing their thoughts in writing?',
    questionType: 'multiple_choice',
    options: [
      { value: 'never', label: 'Never', score: 0 },
      { value: 'rarely', label: 'Rarely', score: 1 },
      { value: 'sometimes', label: 'Sometimes', score: 2 },
      { value: 'often', label: 'Often', score: 3 },
      { value: 'always', label: 'Always', score: 4 }
    ],
    order: 4,
    ageGroup: { min: 6, max: 18 }
  },
  {
    screeningType: 'dyslexia',
    category: 'Phonological Awareness',
    questionId: 'dyslexia_phonological_1',
    question: 'How well can your child break words into individual sounds?',
    questionType: 'multiple_choice',
    options: [
      { value: 'excellent', label: 'Excellent', score: 0 },
      { value: 'good', label: 'Good', score: 1 },
      { value: 'average', label: 'Average', score: 2 },
      { value: 'poor', label: 'Poor', score: 3 },
      { value: 'very_poor', label: 'Very poor', score: 4 }
    ],
    order: 5,
    ageGroup: { min: 6, max: 18 }
  },
  {
    screeningType: 'dyslexia',
    category: 'Memory and Processing',
    questionId: 'dyslexia_memory_1',
    question: 'How well does your child remember sequences of letters or numbers?',
    questionType: 'multiple_choice',
    options: [
      { value: 'excellent', label: 'Excellent', score: 0 },
      { value: 'good', label: 'Good', score: 1 },
      { value: 'average', label: 'Average', score: 2 },
      { value: 'poor', label: 'Poor', score: 3 },
      { value: 'very_poor', label: 'Very poor', score: 4 }
    ],
    order: 6,
    ageGroup: { min: 6, max: 18 }
  }
];

async function seedQuestions() {
  try {
    // Connect to MongoDB
  await mongoose.connect(process.env.DB_URL);
    console.log('Connected to MongoDB');

    // Clear existing questions
    await ScreeningQuestion.deleteMany({});
    console.log('Cleared existing questions');

    // Insert ASD questions
    await ScreeningQuestion.insertMany(asdQuestions);
    console.log(`Inserted ${asdQuestions.length} ASD questions`);

    // Insert Dyslexia questions
    await ScreeningQuestion.insertMany(dyslexiaQuestions);
    console.log(`Inserted ${dyslexiaQuestions.length} Dyslexia questions`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed function
seedQuestions();

