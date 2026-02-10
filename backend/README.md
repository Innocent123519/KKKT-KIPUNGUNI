# Church Management System - Backend API

Node.js backend API for Church Management System using Express.js

## Project Structure

```
backend/
├── config/          # Configuration files (database, etc.)
├── controllers/     # Business logic handlers
├── middleware/      # Custom middleware (auth, validation, etc.)
├── models/          # Database schemas/models
├── routes/          # API routes
├── utils/           # Helper functions
├── uploads/         # File uploads directory
├── server.js        # Main server file
├── package.json     # Dependencies
├── .env             # Environment variables
└── README.md        # This file
```

## Installation

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with configuration

4. Start server:
```bash
npm run dev  # Development with nodemon
npm start    # Production
```

## API Endpoints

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
- `GET /api/v1/reports/matoleo/pdf` - Generate PDF report

## Environment Variables

See `.env` file for all available variables

## Development

```bash
# Install dependencies
npm install

# Run with auto-reload
npm run dev

# Run tests
npm test
```

## Technologies

- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Nodemailer** - Email service

## License

ISC
