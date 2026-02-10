const express = require('express');
const router = express.Router();
const { getLogs } = require('../controllers/logsController');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

// Only admins can view logs
router.get('/', authenticateToken, authorizeRole('ADMIN'), getLogs);

module.exports = router;
