const AuditLog = require('../models/AuditLog');

// Middleware to log authenticated requests
const auditLogger = async (req, res, next) => {
  try {
    // Don't log the logs route to avoid recursion
    if (req.path && req.path.startsWith('/api/v1/logs')) return next();

    const user = req.user || null;

    const log = new AuditLog({
      user: user && user.id ? user.id : undefined,
      username: user && user.email ? user.email : (user && user.name ? user.name : undefined),
      action: `${req.method} ${req.path}`,
      route: req.originalUrl || req.path,
      method: req.method,
      ip: req.ip || req.headers['x-forwarded-for'] || req.connection?.remoteAddress,
      details: {
        params: req.params,
        query: req.query,
        // limit body size to avoid huge logs
        body: (() => {
          try {
            const b = req.body;
            if (!b) return undefined;
            const copy = JSON.parse(JSON.stringify(b));
            return copy;
          } catch (err) {
            return undefined;
          }
        })()
      }
    });

    // Save without awaiting to avoid delaying response too much
    log.save().catch(() => {});
  } catch (e) {
    // swallow errors so logging does not break requests
  }

  next();
};

// Helper to create explicit audit entry (e.g., on login)
const createAudit = async ({ user, action, route, method, ip, details }) => {
  try {
    const entry = new AuditLog({
      user: user && user.id ? user.id : undefined,
      username: user && user.email ? user.email : (user && user.name ? user.name : undefined),
      action: action || `${method || 'N/A'} ${route || 'N/A'}`,
      route,
      method,
      ip,
      details
    });
    await entry.save();
  } catch (err) {
    // ignore
  }
};

module.exports = {
  auditLogger,
  createAudit
};
