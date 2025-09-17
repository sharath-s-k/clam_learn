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
} from '@mui/material';
import {
  Assessment,
  Psychology,
  School,
  TrendingUp,
  History,
  Warning,
  CheckCircle,
  Info,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get('/api/user/dashboard');
        setDashboardData(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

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

  if (!dashboardData) {
    return (
      <Container maxWidth="lg">
        <Alert severity="info" sx={{ mt: 2 }}>
          No data available
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Welcome back, {dashboardData.user.firstName}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here's an overview of your screening activities and results.
        </Typography>
      </Box>

      {/* Quick Actions */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Psychology sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
              <Typography variant="h6" gutterBottom>
                ASD Screening
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Autism Spectrum Disorder assessment
              </Typography>
            </CardContent>
            <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
              <Button
                variant="contained"
                onClick={() => navigate('/screening/asd')}
                startIcon={<Assessment />}
              >
                Start Assessment
              </Button>
            </CardActions>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <School sx={{ fontSize: 40, color: 'secondary.main', mb: 1 }} />
              <Typography variant="h6" gutterBottom>
                Dyslexia Screening
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Reading and writing assessment
              </Typography>
            </CardContent>
            <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => navigate('/screening/dyslexia')}
                startIcon={<Assessment />}
              >
                Start Assessment
              </Button>
            </CardActions>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <History sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
              <Typography variant="h6" gutterBottom>
                View Results
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Review past screening results
              </Typography>
            </CardContent>
            <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
              <Button
                variant="contained"
                color="success"
                onClick={() => navigate('/results')}
                startIcon={<TrendingUp />}
              >
                View History
              </Button>
            </CardActions>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <TrendingUp sx={{ fontSize: 40, color: 'info.main', mb: 1 }} />
              <Typography variant="h6" gutterBottom>
                Statistics
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Total: {dashboardData.statistics.totalScreenings}
              </Typography>
            </CardContent>
            <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
              <Button
                variant="outlined"
                color="info"
                onClick={() => navigate('/results')}
                startIcon={<TrendingUp />}
              >
                View Details
              </Button>
            </CardActions>
          </Card>
        </Grid>
      </Grid>

      {/* Statistics and Recent Results */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Screening Statistics
            </Typography>
            <List>
              <ListItem>
                <ListItemText
                  primary="Total Screenings"
                  secondary={dashboardData.statistics.totalScreenings}
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="ASD Screenings"
                  secondary={dashboardData.statistics.asdScreenings}
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Dyslexia Screenings"
                  secondary={dashboardData.statistics.dyslexiaScreenings}
                />
              </ListItem>
            </List>
            
            {dashboardData.statistics.riskDistribution.length > 0 && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Risk Level Distribution
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {dashboardData.statistics.riskDistribution.map((item) => (
                    <Chip
                      key={item._id}
                      label={`${item._id}: ${item.count}`}
                      color={getRiskLevelColor(item._id)}
                      icon={getRiskLevelIcon(item._id)}
                    />
                  ))}
                </Box>
              </Box>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Recent Results
            </Typography>
            {dashboardData.recentResults.length > 0 ? (
              <List>
                {dashboardData.recentResults.map((result) => (
                  <ListItem key={result._id} divider>
                    <ListItemIcon>
                      {result.screeningType === 'asd' ? (
                        <Psychology color="primary" />
                      ) : (
                        <School color="secondary" />
                      )}
                    </ListItemIcon>
                    <ListItemText
                      primary={`${result.screeningType.toUpperCase()} Screening`}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {new Date(result.completedAt).toLocaleDateString()}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                            <Chip
                              label={result.riskLevel}
                              color={getRiskLevelColor(result.riskLevel)}
                              size="small"
                            />
                            <Typography variant="caption">
                              Score: {result.percentageScore.toFixed(1)}%
                            </Typography>
                          </Box>
                        </Box>
                      }
                    />
                    <Button
                      size="small"
                      onClick={() => navigate(`/results/${result._id}`)}
                    >
                      View
                    </Button>
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography variant="body2" color="text.secondary">
                No screening results yet. Start your first assessment!
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;

