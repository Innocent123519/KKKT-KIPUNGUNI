const AuditLog = require('../models/AuditLog');

// GET /api/v1/logs
const getLogs = async (req, res) => {
  try {
    const { page = 1, limit = 50, userId, action, from, to } = req.query;
    const q = {};
    if (userId) q.user = userId;
    if (action) q.action = new RegExp(action, 'i');
    if (from || to) q.createdAt = {};
    if (from) q.createdAt.$gte = new Date(from);
    if (to) q.createdAt.$lte = new Date(to);

    const skip = (Math.max(1, parseInt(page, 10)) - 1) * parseInt(limit, 10);

    const [items, total] = await Promise.all([
      AuditLog.find(q).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit, 10)),
      AuditLog.countDocuments(q)
    ]);

    res.json({
      data: items,
      meta: { page: parseInt(page, 10), limit: parseInt(limit, 10), total }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getLogs
};
