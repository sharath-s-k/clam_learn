# Integrated Screening System for ASD and Dyslexia

A comprehensive full-stack web application that provides screening assessments for Autism Spectrum Disorder (ASD) and Dyslexia. The system allows users to register, complete assessments, view results, and track their screening history.

## 🏗️ Architecture Overview

### Frontend (React)
- **Framework**: React 18 with Material-UI
- **Routing**: React Router v6
- **State Management**: React Context API
- **Forms**: React Hook Form with Yup validation
- **HTTP Client**: Axios
- **Charts**: Recharts for data visualization

### Backend (Node.js)
- **Runtime**: Node.js with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Helmet, CORS, Rate Limiting
- **Validation**: Express-validator
- **Password Hashing**: bcryptjs

### Key Features
- 🔐 User authentication and authorization
- 📊 Dual screening system (ASD & Dyslexia)
- 📈 Results tracking and history
- 🎯 Risk assessment and recommendations
- 📱 Responsive design
- 🔒 Secure data handling
- 📋 Comprehensive user profiles

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blr
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example environment file
   cp server/env.example server/.env
   
   # Edit server/.env with your configuration
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/screening_system
   JWT_SECRET=your_super_secure_jwt_secret_key_change_this_in_production
   JWT_EXPIRE=7d
   ```

4. **Start MongoDB**
   ```bash
   # Make sure MongoDB is running on your system
   mongod
   ```

5. **Seed the database with questions**
   ```bash
   cd server
   node scripts/seedQuestions.js
   ```

6. **Start the development servers**
   ```bash
   # From the root directory
   npm run dev
   ```

   This will start:
   - Backend server on http://localhost:5000
   - Frontend development server on http://localhost:3000

## 📁 Project Structure

```
blr/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   └── App.jsx         # Main app component
│   └── package.json
├── server/                 # Node.js backend
│   ├── middleware/         # Custom middleware
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── scripts/           # Database scripts
│   ├── index.js           # Server entry point
│   └── package.json
├── package.json           # Root package.json
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/verify-token` - Verify JWT token

### User Management
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `GET /api/user/dashboard` - Get dashboard data
- `GET /api/user/screening-history` - Get screening history
- `DELETE /api/user/account` - Delete user account

### Screening
- `GET /api/screening/questions/:type` - Get screening questions
- `POST /api/screening/submit` - Submit screening responses
- `GET /api/screening/results` - Get user's screening results
- `GET /api/screening/results/:id` - Get specific screening result

## 🎯 Screening Types

### ASD (Autism Spectrum Disorder)
- **Categories**: Social Communication, Repetitive Behaviors, Sensory Processing, Communication
- **Age Range**: 2-18 years
- **Question Types**: Multiple choice, Likert scale, Yes/No
- **Risk Levels**: Low (0-39%), Moderate (40-69%), High (70%+)

### Dyslexia
- **Categories**: Reading Skills, Writing Skills, Phonological Awareness, Memory and Processing
- **Age Range**: 6-18 years
- **Question Types**: Multiple choice, Likert scale, Yes/No
- **Risk Levels**: Low (0-29%), Moderate (30-59%), High (60%+)

## 🛡️ Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs with salt rounds
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **CORS Protection**: Configured for specific origins
- **Helmet**: Security headers
- **Input Validation**: Server-side validation with express-validator
- **Environment Variables**: Sensitive data in environment files

## 📊 Data Models

### User Model
```javascript
{
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  role: String (user/admin),
  dateOfBirth: Date,
  gender: String,
  isActive: Boolean,
  lastLogin: Date,
  screeningHistory: [ObjectId]
}
```

### ScreeningQuestion Model
```javascript
{
  screeningType: String (asd/dyslexia),
  category: String,
  questionId: String (unique),
  question: String,
  questionType: String,
  options: [Object],
  order: Number,
  ageGroup: Object,
  isActive: Boolean
}
```

### ScreeningResult Model
```javascript
{
  userId: ObjectId,
  screeningType: String,
  responses: [Object],
  totalScore: Number,
  maxPossibleScore: Number,
  percentageScore: Number,
  riskLevel: String,
  recommendations: [String],
  completedAt: Date,
  metadata: Object
}
```

## 🚀 Deployment

### Production Environment Variables
```bash
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://your-production-mongodb-uri
JWT_SECRET=your-super-secure-production-jwt-secret
JWT_EXPIRE=7d
```

### Build for Production
```bash
# Build the React app
npm run build

# Start the production server
cd server
npm start
```

## 🧪 Testing

### Run Tests
```bash
# Frontend tests
cd client
npm test

# Backend tests (if implemented)
cd server
npm test
```

## 📝 Development Scripts

```bash
# Install all dependencies
npm run install-all

# Start development servers (both frontend and backend)
npm run dev

# Start only the backend server
npm run server

# Start only the frontend client
npm run client

# Build the frontend for production
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the existing issues in the repository
2. Create a new issue with detailed information
3. Include error messages, steps to reproduce, and environment details

## 🔮 Future Enhancements

- [ ] Admin dashboard for managing questions and users
- [ ] Email notifications for results
- [ ] PDF report generation
- [ ] Multi-language support
- [ ] Mobile app development
- [ ] Advanced analytics and reporting
- [ ] Integration with healthcare systems
- [ ] Real-time chat support
- [ ] Progress tracking over time
- [ ] Customizable screening questionnaires

## 📚 Resources

- [React Documentation](https://reactjs.org/docs)
- [Material-UI Documentation](https://mui.com/)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [JWT Documentation](https://jwt.io/introduction)
