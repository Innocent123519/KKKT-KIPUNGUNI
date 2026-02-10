# Backend Setup Guide

Your Node.js backend has been created! Here's how to get started.

## 📁 Backend Folder Structure

```
backend/
├── config/              # Configuration files
│   └── database.js      # MongoDB connection
├── controllers/         # Business logic
│   └── authController.js
├── middleware/          # Express middleware
│   ├── auth.js         # JWT authentication
│   ├── errorHandler.js # Error handling
│   └── validation.js   # Input validation
├── models/             # Database schemas (MongoDB/Mongoose)
├── routes/             # API endpoints
│   ├── authRoutes.js
│   ├── usersRoutes.js
│   ├── membersRoutes.js
│   ├── financeRoutes.js
│   ├── eventsRoutes.js
│   └── reportsRoutes.js
├── utils/              # Helper functions
│   ├── jwt.js         # JWT utilities
│   ├── response.js    # API response formatter
│   └── logger.js      # Logging utility
├── uploads/           # File upload directory
├── server.js          # Main server file
├── package.json       # Dependencies
├── .env              # Environment variables
├── .gitignore        # Git ignore rules
└── README.md         # Documentation

```

## 🚀 Getting Started

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Edit the `.env` file with your settings:

```env
PORT=5000
NODE_ENV=development
DB_URI=mongodb://localhost:27017/church-management
JWT_SECRET=your_secret_key_here
FRONTEND_URL=http://localhost:3000
```

### 3. Install MongoDB (if not already installed)

**On Windows:**
- Download from: https://www.mongodb.com/try/download/community
- Install and start MongoDB service

**Using Docker:**
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

### 4. Start the Backend Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

You should see:
```
=== Church Management System API ===
Server running on http://localhost:5000
Environment: development
Frontend URL: http://localhost:3000
```

### 5. Test the API

**Health check:**
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "API is running",
  "timestamp": "2026-01-26T..."
}
```

## 📝 Available API Endpoints

### Authentication
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - User registration  
- `POST /api/v1/auth/logout` - User logout

### Users
- `GET /api/v1/users` - Get all users
- `GET /api/v1/users/:id` - Get user by ID
- `PUT /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user

### Members
- `GET /api/v1/members` - Get all members
- `POST /api/v1/members` - Create new member
- `GET /api/v1/members/:id` - Get member details
- `PUT /api/v1/members/:id` - Update member
- `DELETE /api/v1/members/:id` - Delete member

### Finance (Matoleo)
- `GET /api/v1/finance/matoleo` - Get all contributions
- `POST /api/v1/finance/matoleo` - Record new contribution
- `GET /api/v1/finance/matoleo/:id` - Get contribution details
- `PUT /api/v1/finance/matoleo/:id` - Update contribution
- `DELETE /api/v1/finance/matoleo/:id` - Delete contribution

### Events
- `GET /api/v1/events` - Get all events
- `POST /api/v1/events` - Create new event
- `GET /api/v1/events/:id` - Get event details
- `PUT /api/v1/events/:id` - Update event
- `DELETE /api/v1/events/:id` - Delete event

### Reports
- `GET /api/v1/reports/matoleo` - Get matoleo reports
- `GET /api/v1/reports/matoleo/monthly` - Get monthly report
- `GET /api/v1/reports/members` - Get members report
- `GET /api/v1/reports/events` - Get events report

## 🔧 Key Technologies

- **Express.js** - Web framework
- **MongoDB/Mongoose** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Nodemailer** - Email sending
- **Multer** - File uploads

## 📚 File Descriptions

### `server.js`
Main entry point. Initializes Express app, sets up middleware, and routes.

### `middleware/`
- **auth.js** - JWT token verification and role authorization
- **errorHandler.js** - Centralized error handling
- **validation.js** - Input validation using express-validator

### `controllers/`
Business logic for handling requests. Example: authController.js handles login/register/logout.

### `routes/`
API route definitions. Each file defines endpoints for a specific resource.

### `utils/`
Helper functions like JWT token generation, response formatting, and logging.

### `models/`
Mongoose schemas for MongoDB (create User, Member, Event, Finance models here).

## 🧪 Testing Endpoints

### Using cURL:

```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Test login (implement actual logic)
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Using Postman:

1. Import the API collection
2. Set environment variables for `BASE_URL`
3. Test each endpoint

## 🔐 Security Tips

1. **Keep .env secure** - Never commit .env to git
2. **Use strong JWT secret** - Change `JWT_SECRET` in production
3. **Hash passwords** - Always use bcrypt for password storage
4. **Validate input** - Use express-validator for all inputs
5. **Enable CORS properly** - Only allow trusted origins
6. **Use HTTPS in production** - Always use HTTPS for API
7. **Rate limiting** - Implement rate limiting for sensitive endpoints

## 📖 Next Steps

1. Create MongoDB schemas in `models/` folder
2. Implement actual logic in `controllers/`
3. Connect routes to controllers
4. Add database queries
5. Implement authentication
6. Add input validation
7. Test all endpoints
8. Deploy to production

## 🆘 Troubleshooting

**Port 5000 already in use:**
```bash
# Change PORT in .env to 5001 or kill process using port 5000
```

**MongoDB connection fails:**
- Ensure MongoDB is running
- Check `DB_URI` in .env
- Verify connection string format

**Token expired:**
- Tokens expire based on `JWT_EXPIRE` setting
- Implement refresh token logic

## 📞 Support

For more information, check:
- Express.js docs: https://expressjs.com/
- MongoDB docs: https://docs.mongodb.com/
- JWT docs: https://jwt.io/
- Mongoose docs: https://mongoosejs.com/

Happy coding! 🎉
