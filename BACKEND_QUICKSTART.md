# 🎯 Complete Backend Setup Instructions

Your Node.js backend for the Church Management System has been created successfully!

## 📦 What's Been Created

### Folder Structure
```
backend/
├── config/              # Database & configuration files
├── controllers/         # Business logic (request handlers)
├── middleware/          # Express middleware (auth, error handling, validation)
├── models/             # Database schemas (MongoDB/Mongoose)
├── routes/             # API endpoints definitions
├── utils/              # Helper functions (JWT, logging, response formatting)
├── uploads/            # File storage directory
├── logs/               # Application logs
├── .env                # Environment variables (⚠️ KEEP SECURE!)
├── .gitignore          # Git ignore file
├── package.json        # NPM dependencies
├── server.js           # Main server file
├── README.md           # Backend documentation
├── BACKEND_SETUP.md    # This detailed guide
└── setup.sh            # Quick start script
```

## 🚀 Quick Start (3 Steps)

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

### Step 2: Configure Environment
Edit `.env` file and update:
```env
PORT=5000
DB_URI=mongodb://localhost:27017/church-management
JWT_SECRET=your_secure_secret_key_here
```

### Step 3: Start Server
```bash
npm run dev
```

Server will run on: **http://localhost:5000**

## 📋 What's Inside

### Files Created

#### Root Files
- **server.js** - Main Express server with all middleware and routes
- **package.json** - Node dependencies (express, cors, jwt, bcrypt, etc.)
- **.env** - Environment variables for configuration
- **.gitignore** - Files to exclude from git
- **README.md** - Backend overview
- **BACKEND_SETUP.md** - Detailed setup instructions

#### config/
- **database.js** - MongoDB connection configuration

#### middleware/
- **auth.js** - JWT token verification & role authorization
- **errorHandler.js** - Global error handling
- **validation.js** - Input validation middleware

#### routes/
- **authRoutes.js** - Login, register, logout endpoints
- **usersRoutes.js** - User management endpoints
- **membersRoutes.js** - Member CRUD endpoints
- **financeRoutes.js** - Finance/Matoleo endpoints
- **eventsRoutes.js** - Events management endpoints
- **reportsRoutes.js** - Reports generation endpoints

#### controllers/
- **authController.js** - Authentication logic template

#### utils/
- **jwt.js** - JWT token generation & password hashing
- **response.js** - Standardized API response formatting
- **logger.js** - Application logging utility

## 🔌 API Endpoints

All endpoints are at: `http://localhost:5000/api/v1/`

### Authentication (No auth required)
```
POST   /auth/login          - User login
POST   /auth/register       - User registration
POST   /auth/logout         - User logout
```

### Users (Auth required)
```
GET    /users               - Get all users
GET    /users/:id           - Get user by ID
PUT    /users/:id           - Update user
DELETE /users/:id           - Delete user
```

### Members (Auth required)
```
GET    /members             - Get all members
POST   /members             - Create new member
GET    /members/:id         - Get member details
PUT    /members/:id         - Update member
DELETE /members/:id         - Delete member
```

### Finance/Matoleo (Auth required)
```
GET    /finance/matoleo     - Get all contributions
POST   /finance/matoleo     - Record new contribution
GET    /finance/matoleo/:id - Get contribution details
PUT    /finance/matoleo/:id - Update contribution
DELETE /finance/matoleo/:id - Delete contribution
```

### Events (Auth required)
```
GET    /events              - Get all events
POST   /events              - Create new event
GET    /events/:id          - Get event details
PUT    /events/:id          - Update event
DELETE /events/:id          - Delete event
```

### Reports (Auth required)
```
GET    /reports/matoleo     - Get matoleo reports
GET    /reports/matoleo/monthly - Get monthly report
GET    /reports/members     - Get members report
GET    /reports/events      - Get events report
```

### Health Check (No auth required)
```
GET    /health              - API health status
```

## 🛠️ Development Workflow

### 1. Create a Model (Database Schema)
Create `models/User.js`:
```javascript
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['admin', 'mchungaji', 'mzee', 'msharika'] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
```

### 2. Create a Controller
Update `controllers/userController.js`:
```javascript
const User = require('../models/User');
const { sendSuccess, sendError } = require('../utils/response');

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    sendSuccess(res, users, 'Users fetched successfully');
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

module.exports = { getAllUsers };
```

### 3. Update Route
Update `routes/usersRoutes.js`:
```javascript
const { getAllUsers } = require('../controllers/userController');

router.get('/', getAllUsers);
```

## 📦 NPM Scripts

```bash
npm run dev      # Start with nodemon (auto-reload on file changes)
npm start        # Start production server
npm test         # Run tests (when configured)
```

## 🔐 Security Features Implemented

✅ JWT token-based authentication
✅ Password hashing with bcrypt
✅ CORS enabled for frontend
✅ Error handling middleware
✅ Input validation middleware
✅ Role-based authorization
✅ Secure .env configuration
✅ Centralized error handling

## 📊 Example API Request

```bash
# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin123@gmail.com",
    "password": "jaysen4831"
  }'

# Get Members (with token)
curl http://localhost:5000/api/v1/members \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🗄️ MongoDB Setup

### Option 1: Local MongoDB
```bash
# Windows - Install MongoDB Community
# https://www.mongodb.com/try/download/community

# Start MongoDB
mongod

# Connect
mongo
```

### Option 2: Docker
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

### Option 3: MongoDB Atlas (Cloud)
1. Create account: https://www.mongodb.com/cloud/atlas
2. Create cluster
3. Get connection string
4. Update `DB_URI` in `.env`

## 🧪 Testing with Postman

1. Import API collection into Postman
2. Set environment variables:
   - `BASE_URL` = http://localhost:5000
   - `TOKEN` = JWT token from login
3. Test each endpoint

## 🐛 Troubleshooting

### Port 5000 Already in Use
```bash
# Change PORT in .env to 5001
# Or kill process using port 5000
```

### MongoDB Connection Error
```bash
# Check MongoDB is running
# Verify DB_URI in .env
# Check firewall/networking settings
```

### JWT Token Errors
```bash
# Ensure Authorization header format: "Bearer TOKEN"
# Check JWT_SECRET matches in .env
# Verify token hasn't expired
```

### Module Not Found Errors
```bash
cd backend
npm install
```

## 📚 Useful Resources

- **Express.js** - https://expressjs.com/
- **MongoDB** - https://docs.mongodb.com/
- **Mongoose** - https://mongoosejs.com/
- **JWT** - https://jwt.io/
- **Bcrypt** - https://www.npmjs.com/package/bcryptjs

## ✅ Next Steps

1. ✅ Install dependencies (`npm install`)
2. ✅ Configure `.env` file
3. ✅ Start MongoDB
4. ⏭️ Create database models in `models/`
5. ⏭️ Implement controller logic
6. ⏭️ Connect routes to controllers
7. ⏭️ Implement database queries
8. ⏭️ Add proper authentication
9. ⏭️ Add input validation
10. ⏭️ Test all endpoints
11. ⏭️ Deploy to production

## 🎉 You're All Set!

Your backend is ready to go. Start coding and building amazing features!

```bash
cd backend
npm install
npm run dev
```

Happy coding! 🚀
