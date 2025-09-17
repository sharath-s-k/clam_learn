import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Stepper,
  Step,
  StepLabel,
  Alert,
  CircularProgress,
  Paper,
  LinearProgress,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const DyslexiaScreening = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await axios.get('/api/screening/questions/dyslexia');
        setQuestions(response.data.questions);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load questions');
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const handleAnswerChange = (questionId, answer) => {
    setResponses(prev => {
      const existing = prev.find(r => r.questionId === questionId);
      if (existing) {
        return prev.map(r => r.questionId === questionId ? { ...r, answer } : r);
      } else {
        return [...prev, { questionId, answer }];
      }
    });
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      setError('');

      // Check if all questions are answered
      if (responses.length !== questions.length) {
        setError('Please answer all questions before submitting');
        return;
      }

      const response = await axios.post('/api/screening/submit', {
        screeningType: 'dyslexia',
        responses,
        metadata: {
          userAgent: navigator.userAgent,
          sessionDuration: Date.now() - (window.sessionStart || Date.now()),
        }
      });

      // Redirect to results page
      navigate(`/results/${response.data.result.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit screening');
    } finally {
      setSubmitting(false);
    }
  };

  const getCurrentAnswer = (questionId) => {
    const response = responses.find(r => r.questionId === questionId);
    return response?.answer || '';
  };

  const isLastQuestion = currentStep === questions.length - 1;
  const isFirstQuestion = currentStep === 0;
  const currentQuestion = questions[currentStep];
  const progress = questions.length > 0 ? ((currentStep + 1) / questions.length) * 100 : 0;

  if (loading) {
    return (
      <Container maxWidth="md">
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error && !currentQuestion) {
    return (
      <Container maxWidth="md">
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Dyslexia Screening Assessment
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          This assessment helps identify potential signs of dyslexia and reading difficulties. 
          Please answer each question based on your observations of reading and writing skills.
        </Typography>
        
        <Paper sx={{ p: 2, mb: 3, bgcolor: 'secondary.light', color: 'secondary.contrastText' }}>
          <Typography variant="body2">
            <strong>Important:</strong> This screening tool is for informational purposes only 
            and should not replace professional educational or medical evaluation. If you have 
            concerns about reading difficulties, please consult with educational specialists 
            or healthcare providers.
          </Typography>
        </Paper>

        <LinearProgress 
          variant="determinate" 
          value={progress} 
          sx={{ mb: 3, height: 8, borderRadius: 4 }}
        />
      </Box>

      {questions.length > 0 && (
        <>
          <Stepper activeStep={currentStep} alternativeLabel sx={{ mb: 4 }}>
            {questions.map((question, index) => (
              <Step key={question._id}>
                <StepLabel>
                  {index + 1}
                </StepLabel>
              </Step>
            ))}
          </Stepper>

          <Card>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" gutterBottom>
                Question {currentStep + 1} of {questions.length}
              </Typography>
              
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Category: {currentQuestion?.category}
              </Typography>

              <Typography variant="h6" sx={{ mb: 3 }}>
                {currentQuestion?.question}
              </Typography>

              <FormControl component="fieldset" fullWidth>
                <RadioGroup
                  value={getCurrentAnswer(currentQuestion?.questionId || '')}
                  onChange={(e) => handleAnswerChange(currentQuestion?.questionId || '', e.target.value)}
                >
                  {currentQuestion?.options.map((option) => (
                    <FormControlLabel
                      key={option.value}
                      value={option.value}
                      control={<Radio />}
                      label={option.label}
                      sx={{ mb: 1 }}
                    />
                  ))}
                </RadioGroup>
              </FormControl>
            </CardContent>
          </Card>

          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button
              variant="outlined"
              onClick={handlePrevious}
              disabled={isFirstQuestion}
            >
              Previous
            </Button>

            {isLastQuestion ? (
              <Button
                variant="contained"
                color="secondary"
                onClick={handleSubmit}
                disabled={submitting || responses.length !== questions.length}
                size="large"
              >
                {submitting ? <CircularProgress size={24} /> : 'Submit Assessment'}
              </Button>
            ) : (
              <Button
                variant="contained"
                color="secondary"
                onClick={handleNext}
                disabled={!getCurrentAnswer(currentQuestion?.questionId || '')}
              >
                Next
              </Button>
            )}
          </Box>

          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Progress: {currentStep + 1} of {questions.length} questions completed
            </Typography>
          </Box>
        </>
      )}
    </Container>
  );
};

export default DyslexiaScreening;

