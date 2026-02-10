require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

// Import routes
const authRoutes = require('./routes/authRoutes');
const usersRoutes = require('./routes/usersRoutes');
const membersRoutes = require('./routes/membersRoutes');
const financeRoutes = require('./routes/financeRoutes');
const eventsRoutes = require('./routes/eventsRoutes');
const reportsRoutes = require('./routes/reportsRoutes');

// Import middleware
const errorHandler = require('./middleware/errorHandler');
const { authenticateToken } = require('./middleware/auth');
const { auditLogger } = require('./middleware/audit');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// audit logger (records requests/actions)
app.use(auditLogger);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'API is running', timestamp: new Date() });
});

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', authenticateToken, usersRoutes);
app.use('/api/v1/members', authenticateToken, membersRoutes);
app.use('/api/v1/finance', authenticateToken, financeRoutes);
app.use('/api/v1/events', authenticateToken, eventsRoutes);
app.use('/api/v1/reports', authenticateToken, reportsRoutes);
const logsRoutes = require('./routes/logsRoutes');
app.use('/api/v1/logs', logsRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n=== Church Management System API ===");
  console.log(`Server running on http://${process.env.HOST || 'localhost'}:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Frontend URL: ${process.env.FRONTEND_URL}\n`);
});

module.exports = app;
