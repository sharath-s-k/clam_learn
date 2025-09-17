const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Integrated Screening System...\n');

// Check if .env file exists in server directory
const envPath = path.join(__dirname, 'server', '.env');
const envExamplePath = path.join(__dirname, 'server', 'env.example');

if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    console.log('📝 Creating .env file from template...');
    const envContent = fs.readFileSync(envExamplePath, 'utf8');
    fs.writeFileSync(envPath, envContent);
    console.log('✅ .env file created successfully!');
  } else {
    console.log('❌ env.example file not found!');
  }
} else {
  console.log('✅ .env file already exists');
}

console.log('\n📋 Setup Instructions:');
console.log('1. Make sure MongoDB is running on your system');
console.log('2. Update server/.env with your MongoDB connection string');
console.log('3. Run: npm run dev (to start both frontend and backend)');
console.log('4. Or run: cd server && node scripts/seedQuestions.js (to seed the database)');

console.log('\n🌐 Access URLs:');
console.log('- Frontend: http://localhost:3000');
console.log('- Backend API: http://localhost:5000');
console.log('- API Health Check: http://localhost:5000/api/health');

console.log('\n✨ Setup complete! Happy coding!');
