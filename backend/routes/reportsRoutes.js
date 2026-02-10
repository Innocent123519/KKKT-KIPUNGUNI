// Reports routes
const express = require('express');
const router = express.Router();

// GET /api/v1/reports/matoleo
router.get('/matoleo', (req, res) => {
  res.json({ message: 'Get matoleo reports' });
});

// GET /api/v1/reports/matoleo/monthly
router.get('/matoleo/monthly', (req, res) => {
  res.json({ message: 'Get monthly matoleo report' });
});

// GET /api/v1/reports/matoleo/pdf
router.get('/matoleo/pdf', (req, res) => {
  res.json({ message: 'Generate PDF matoleo report' });
});

// GET /api/v1/reports/members
router.get('/members', (req, res) => {
  res.json({ message: 'Get members report' });
});

// GET /api/v1/reports/events
router.get('/events', (req, res) => {
  res.json({ message: 'Get events report' });
});

module.exports = router;
