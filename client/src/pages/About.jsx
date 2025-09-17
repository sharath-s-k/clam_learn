import React from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  Psychology,
  School,
  Security,
  Assessment,
  TrendingUp,
  Support,
  Info,
  CheckCircle,
} from '@mui/icons-material';

const About = () => {
  const features = [
    {
      title: 'Evidence-Based Assessments',
      description: 'Our screening tools are based on established research and clinical guidelines.',
      icon: <Assessment color="primary" />,
    },
    {
      title: 'Secure & Confidential',
      description: 'All data is encrypted and stored securely with strict privacy controls.',
      icon: <Security color="primary" />,
    },
    {
      title: 'Comprehensive Results',
      description: 'Detailed analysis with actionable recommendations for next steps.',
      icon: <TrendingUp color="primary" />,
    },
    {
      title: 'Professional Support',
      description: 'Guidance on when and how to seek professional evaluation.',
      icon: <Support color="primary" />,
    },
  ];

  const asdInfo = [
    'Social communication and interaction patterns',
    'Repetitive behaviors and restricted interests',
    'Sensory processing differences',
    'Developmental milestones assessment',
    'Age-appropriate screening criteria',
  ];

  const dyslexiaInfo = [
    'Reading fluency and accuracy evaluation',
    'Phonological awareness assessment',
    'Writing and spelling skills analysis',
    'Memory and processing speed evaluation',
    'Educational impact assessment',
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 6 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          About Our Screening System
        </Typography>
        <Typography variant="h6" component="h2" align="center" color="text.secondary" sx={{ mb: 4 }}>
          Comprehensive, evidence-based assessments for developmental screening
        </Typography>
      </Box>

      {/* Mission Statement */}
      <Paper sx={{ p: 4, mb: 6, bgcolor: 'primary.light', color: 'primary.contrastText' }}>
        <Typography variant="h5" gutterBottom align="center">
          Our Mission
        </Typography>
        <Typography variant="body1" align="center" sx={{ maxWidth: 800, mx: 'auto' }}>
          To provide accessible, evidence-based screening tools that help identify potential 
          developmental concerns early, enabling timely intervention and support for individuals 
          and families. Our platform combines clinical expertise with user-friendly technology 
          to make professional-grade assessments available to everyone.
        </Typography>
      </Paper>

      {/* Features */}
      <Typography variant="h4" component="h2" gutterBottom align="center" sx={{ mb: 4 }}>
        Why Choose Our Platform?
      </Typography>
      <Grid container spacing={3} sx={{ mb: 6 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <Box sx={{ mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Screening Types */}
      <Grid container spacing={4} sx={{ mb: 6 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Psychology sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                <Typography variant="h5">
                  Autism Spectrum Disorder (ASD) Screening
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ mb: 3 }}>
                Our ASD screening tool evaluates key areas of development including social 
                communication, repetitive behaviors, and sensory processing patterns.
              </Typography>
              <Typography variant="h6" gutterBottom>
                Assessment Areas:
              </Typography>
              <List dense>
                {asdInfo.map((item, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <CheckCircle color="primary" />
                    </ListItemIcon>
                    <ListItemText primary={item} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <School sx={{ fontSize: 40, color: 'secondary.main', mr: 2 }} />
                <Typography variant="h5">
                  Dyslexia Screening
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ mb: 3 }}>
                Our dyslexia screening focuses on reading, writing, and language processing 
                skills to identify potential learning differences.
              </Typography>
              <Typography variant="h6" gutterBottom>
                Assessment Areas:
              </Typography>
              <List dense>
                {dyslexiaInfo.map((item, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <CheckCircle color="secondary" />
                    </ListItemIcon>
                    <ListItemText primary={item} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* How It Works */}
      <Paper sx={{ p: 4, mb: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom align="center">
          How Our Screening Process Works
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Box sx={{ 
                width: 60, 
                height: 60, 
                borderRadius: '50%', 
                bgcolor: 'primary.main', 
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
                fontSize: '1.5rem',
                fontWeight: 'bold'
              }}>
                1
              </Box>
              <Typography variant="h6" gutterBottom>
                Create Account
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Sign up for a free account to access our screening tools
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Box sx={{ 
                width: 60, 
                height: 60, 
                borderRadius: '50%', 
                bgcolor: 'primary.main', 
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
                fontSize: '1.5rem',
                fontWeight: 'bold'
              }}>
                2
              </Box>
              <Typography variant="h6" gutterBottom>
                Complete Assessment
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Answer questions based on observed behaviors and skills
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Box sx={{ 
                width: 60, 
                height: 60, 
                borderRadius: '50%', 
                bgcolor: 'primary.main', 
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
                fontSize: '1.5rem',
                fontWeight: 'bold'
              }}>
                3
              </Box>
              <Typography variant="h6" gutterBottom>
                Review Results
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Get detailed analysis and personalized recommendations
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Box sx={{ 
                width: 60, 
                height: 60, 
                borderRadius: '50%', 
                bgcolor: 'primary.main', 
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
                fontSize: '1.5rem',
                fontWeight: 'bold'
              }}>
                4
              </Box>
              <Typography variant="h6" gutterBottom>
                Take Action
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Share results with healthcare providers for next steps
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Important Disclaimers */}
      <Paper sx={{ p: 4, bgcolor: 'warning.light', color: 'warning.contrastText' }}>
        <Typography variant="h5" gutterBottom align="center">
          Important Information
        </Typography>
        <Divider sx={{ my: 2, bgcolor: 'warning.contrastText' }} />
        <Box sx={{ maxWidth: 800, mx: 'auto' }}>
          <Typography variant="body1" paragraph>
            <strong>This screening tool is for informational purposes only</strong> and should not 
            replace professional medical, psychological, or educational evaluation. The results 
            are not a diagnosis and should not be used as the sole basis for making decisions 
            about treatment or intervention.
          </Typography>
          <Typography variant="body1" paragraph>
            If you have concerns about developmental delays, learning difficulties, or other 
            developmental concerns, please consult with qualified healthcare professionals, 
            psychologists, or educational specialists for proper assessment and diagnosis.
          </Typography>
          <Typography variant="body1">
            Our platform is designed to complement, not replace, professional evaluation and 
            should be used as a starting point for discussions with healthcare providers.
          </Typography>
        </Box>
      </Paper>

      {/* Contact Information */}
      <Box sx={{ mt: 6, textAlign: 'center' }}>
        <Typography variant="h5" gutterBottom>
          Need Help or Have Questions?
        </Typography>
        <Typography variant="body1" color="text.secondary">
          If you have questions about our screening tools or need assistance, please consult 
          with your healthcare provider or educational specialist.
        </Typography>
      </Box>
    </Container>
  );
};

export default About;

