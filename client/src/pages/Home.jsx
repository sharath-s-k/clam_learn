import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Assessment,
  Psychology,
  School,
  TrendingUp,
  Security,
  Support,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const features = [
    {
      title: 'ASD Screening',
      description: 'Comprehensive assessment for Autism Spectrum Disorder using evidence-based screening tools.',
      icon: <Psychology sx={{ fontSize: 40 }} />,
      color: '#1976d2',
      path: '/screening/asd',
    },
    {
      title: 'Dyslexia Screening',
      description: 'Specialized screening for dyslexia and reading difficulties with detailed analysis.',
      icon: <School sx={{ fontSize: 40 }} />,
      color: '#dc004e',
      path: '/screening/dyslexia',
    },
    {
      title: 'Progress Tracking',
      description: 'Monitor screening results over time and track developmental progress.',
      icon: <TrendingUp sx={{ fontSize: 40 }} />,
      color: '#2e7d32',
      path: '/results',
    },
  ];

  const benefits = [
    'Evidence-based screening tools',
    'Secure and confidential data storage',
    'Detailed results and recommendations',
    'Progress tracking over time',
    'Professional-grade assessments',
    'Easy-to-use interface',
  ];

  return (
    <Container maxWidth="lg">
      {/* Hero Section */}
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
          color: 'white',
          borderRadius: 2,
          mb: 6,
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom>
          Comprehensive Screening System
        </Typography>
        <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 4 }}>
          Professional assessments for ASD and Dyslexia
        </Typography>
        <Typography variant="body1" sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}>
          Our integrated screening platform provides evidence-based assessments to help identify 
          potential developmental concerns early, enabling timely intervention and support.
        </Typography>
        {!isAuthenticated && (
          <Box>
            <Button
              variant="contained"
              size="large"
              sx={{ 
                mr: 2, 
                bgcolor: 'white', 
                color: 'primary.main',
                '&:hover': { bgcolor: 'grey.100' }
              }}
              onClick={() => navigate('/register')}
            >
              Get Started
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{ 
                borderColor: 'white', 
                color: 'white',
                '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' }
              }}
              onClick={() => navigate('/login')}
            >
              Sign In
            </Button>
          </Box>
        )}
      </Box>

      {/* Features Section */}
      <Typography variant="h3" component="h2" gutterBottom align="center" sx={{ mb: 4 }}>
        Our Screening Tools
      </Typography>
      <Grid container spacing={4} sx={{ mb: 6 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                <Box sx={{ color: feature.color, mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h5" component="h3" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
              {isAuthenticated && (
                <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
                  <Button
                    variant="contained"
                    onClick={() => navigate(feature.path)}
                    sx={{ bgcolor: feature.color }}
                  >
                    Start Assessment
                  </Button>
                </CardActions>
              )}
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Benefits Section */}
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 4, height: '100%' }}>
            <Typography variant="h4" component="h3" gutterBottom>
              Why Choose Our Platform?
            </Typography>
            <List>
              {benefits.map((benefit, index) => (
                <ListItem key={index}>
                  <ListItemIcon>
                    <Security color="primary" />
                  </ListItemIcon>
                  <ListItemText primary={benefit} />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 4, height: '100%' }}>
            <Typography variant="h4" component="h3" gutterBottom>
              How It Works
            </Typography>
            <List>
              <ListItem>
                <ListItemIcon>
                  <Assessment color="primary" />
                </ListItemIcon>
                <ListItemText 
                  primary="1. Create Account"
                  secondary="Sign up for a free account to access screening tools"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <Psychology color="primary" />
                </ListItemIcon>
                <ListItemText 
                  primary="2. Complete Screening"
                  secondary="Answer questions based on observed behaviors and skills"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <TrendingUp color="primary" />
                </ListItemIcon>
                <ListItemText 
                  primary="3. Review Results"
                  secondary="Get detailed analysis and recommendations"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <Support color="primary" />
                </ListItemIcon>
                <ListItemText 
                  primary="4. Take Action"
                  secondary="Share results with healthcare providers for next steps"
                />
              </ListItem>
            </List>
          </Paper>
        </Grid>
      </Grid>

      {/* Disclaimer */}
      <Box sx={{ mt: 6, p: 3, bgcolor: 'grey.100', borderRadius: 2 }}>
        <Typography variant="body2" color="text.secondary" align="center">
          <strong>Important Disclaimer:</strong> This screening tool is for informational purposes only 
          and should not replace professional medical or psychological evaluation. If you have concerns 
          about developmental delays or learning difficulties, please consult with qualified healthcare 
          professionals for proper assessment and diagnosis.
        </Typography>
      </Box>
    </Container>
  );
};

export default Home;

