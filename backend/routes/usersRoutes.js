// Users routes
const express = require('express');
const router = express.Router();

// GET /api/v1/users
router.get('/', (req, res) => {
  res.json({ message: 'Get all users' });
});

// GET /api/v1/users/:id
router.get('/:id', (req, res) => {
  res.json({ message: 'Get user by ID', userId: req.params.id });
});

// PUT /api/v1/users/:id
router.put('/:id', (req, res) => {
  res.json({ message: 'Update user', userId: req.params.id });
});

// DELETE /api/v1/users/:id
router.delete('/:id', (req, res) => {
  res.json({ message: 'Delete user', userId: req.params.id });
});

module.exports = router;
