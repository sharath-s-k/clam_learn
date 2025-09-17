import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  CircularProgress,
  Alert,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
} from '@mui/material';
import {
  Psychology,
  School,
  TrendingUp,
  History,
  Warning,
  CheckCircle,
  Info,
  Assessment,
  Visibility,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const Results = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const [results, setResults] = useState([]);
  const [selectedResult, setSelectedResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tabValue, setTabValue] = useState(0);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);

  useEffect(() => {
    if (id) {
      fetchSpecificResult(id);
    } else {
      fetchAllResults();
    }
  }, [id]);

  const fetchAllResults = async () => {
    try {
      const response = await axios.get('/api/screening/results');
      setResults(response.data.results);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load results');
    } finally {
      setLoading(false);
    }
  };

  const fetchSpecificResult = async (resultId) => {
    try {
      const response = await axios.get(`/api/screening/results/${resultId}`);
      setSelectedResult(response.data.result);
      setDetailDialogOpen(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load result details');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleViewDetails = async (resultId) => {
    try {
      const response = await axios.get(`/api/screening/results/${resultId}`);
      setSelectedResult(response.data.result);
      setDetailDialogOpen(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load result details');
    }
  };

  const getRiskLevelColor = (riskLevel) => {
    switch (riskLevel) {
      case 'high':
        return 'error';
      case 'moderate':
        return 'warning';
      case 'low':
        return 'success';
      default:
        return 'default';
    }
  };

  const getRiskLevelIcon = (riskLevel) => {
    switch (riskLevel) {
      case 'high':
        return <Warning />;
      case 'moderate':
        return <Info />;
      case 'low':
        return <CheckCircle />;
      default:
        return <Info />;
    }
  };

  const getScreeningTypeIcon = (type) => {
    return type === 'asd' ? <Psychology /> : <School />;
  };

  const getScreeningTypeColor = (type) => {
    return type === 'asd' ? 'primary' : 'secondary';
  };

  const filteredResults = results.filter(result => {
    if (tabValue === 0) return true; // All
    if (tabValue === 1) return result.screeningType === 'asd';
    if (tabValue === 2) return result.screeningType === 'dyslexia';
    return true;
  });

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg">
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Screening Results
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Review your screening history and detailed results.
        </Typography>
      </Box>

      {!id && (
        <Paper sx={{ mb: 3 }}>
          <Tabs value={tabValue} onChange={handleTabChange} centered>
            <Tab label="All Results" />
            <Tab label="ASD Screenings" />
            <Tab label="Dyslexia Screenings" />
          </Tabs>
        </Paper>
      )}

      {filteredResults.length > 0 ? (
        <Grid container spacing={3}>
          {filteredResults.map((result) => (
            <Grid item xs={12} md={6} lg={4} key={result._id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box sx={{ mr: 2 }}>
                      {getScreeningTypeIcon(result.screeningType)}
                    </Box>
                    <Box>
                      <Typography variant="h6" component="h2">
                        {result.screeningType.toUpperCase()} Screening
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(result.completedAt).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Chip
                      label={result.riskLevel}
                      color={getRiskLevelColor(result.riskLevel)}
                      icon={getRiskLevelIcon(result.riskLevel)}
                      sx={{ mb: 1 }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      Score: {result.percentageScore.toFixed(1)}%
                    </Typography>
                  </Box>

                  <Typography variant="body2" color="text.secondary">
                    {result.totalScore} out of {result.maxPossibleScore} points
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    startIcon={<Visibility />}
                    onClick={() => handleViewDetails(result._id)}
                  >
                    View Details
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Assessment sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            No screening results found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {tabValue === 0 
              ? "You haven't completed any screenings yet."
              : `You haven't completed any ${tabValue === 1 ? 'ASD' : 'Dyslexia'} screenings yet.`
            }
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/dashboard')}
            startIcon={<Assessment />}
          >
            Start Your First Screening
          </Button>
        </Paper>
      )}

      {/* Detail Dialog */}
      <Dialog
        open={detailDialogOpen}
        onClose={() => setDetailDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {selectedResult && getScreeningTypeIcon(selectedResult.screeningType)}
            <Box sx={{ ml: 2 }}>
              <Typography variant="h6">
                {selectedResult?.screeningType.toUpperCase()} Screening Results
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Completed on {selectedResult && new Date(selectedResult.completedAt).toLocaleDateString()}
              </Typography>
            </Box>
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedResult && (
            <Box>
              {/* Score Summary */}
              <Paper sx={{ p: 2, mb: 3 }}>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Total Score
                    </Typography>
                    <Typography variant="h6">
                      {selectedResult.totalScore} / {selectedResult.maxPossibleScore}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Percentage
                    </Typography>
                    <Typography variant="h6">
                      {selectedResult.percentageScore.toFixed(1)}%
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
                        Risk Level:
                      </Typography>
                      <Chip
                        label={selectedResult.riskLevel}
                        color={getRiskLevelColor(selectedResult.riskLevel)}
                        icon={getRiskLevelIcon(selectedResult.riskLevel)}
                      />
                    </Box>
                  </Grid>
                </Grid>
              </Paper>

              {/* Recommendations */}
              {selectedResult.recommendations && selectedResult.recommendations.length > 0 && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Recommendations
                  </Typography>
                  <List>
                    {selectedResult.recommendations.map((recommendation, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <Info color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={recommendation} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}

              {/* Detailed Responses */}
              <Box>
                <Typography variant="h6" gutterBottom>
                  Detailed Responses
                </Typography>
                <List>
                  {selectedResult.responses.map((response, index) => (
                    <React.Fragment key={index}>
                      <ListItem alignItems="flex-start">
                        <ListItemText
                          primary={response.question}
                          secondary={
                            <Box>
                              <Typography variant="body2" color="text.primary">
                                Answer: {response.answer}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                Score: {response.score}
                              </Typography>
                            </Box>
                          }
                        />
                      </ListItem>
                      {index < selectedResult.responses.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailDialogOpen(false)}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Results;
