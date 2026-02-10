// Permission utility for checking user permissions

export const PERMISSIONS = {
  MEMBERS: {
    CREATE: 'members.create',
    READ: 'members.read',
    UPDATE: 'members.update',
    DELETE: 'members.delete',
  },
  FINANCE: {
    CREATE: 'finance.create',
    READ: 'finance.read',
    UPDATE: 'finance.update',
    DELETE: 'finance.delete',
  },
  EVENTS: {
    CREATE: 'events.create',
    READ: 'events.read',
    UPDATE: 'events.update',
    DELETE: 'events.delete',
  },
  SETTINGS: {
    CREATE: 'settings.create',
    READ: 'settings.read',
    UPDATE: 'settings.update',
    DELETE: 'settings.delete',
  },
  REPORTS: {
    CREATE: 'reports.create',
    READ: 'reports.read',
    UPDATE: 'reports.update',
    DELETE: 'reports.delete',
  },
  MATOLEO: {
    CREATE: 'matoleo.create',
    READ: 'matoleo.read',
    UPDATE: 'matoleo.update',
    DELETE: 'matoleo.delete',
  },
};

// Check if user has specific permission
export const hasPermission = (user, permission) => {
  if (!user || !user.permissions) return false;
  
  const [resource, action] = permission.split('.');
  const resourcePerms = user.permissions[resource];
  
  return resourcePerms && resourcePerms.includes(action);
};

// Get user permissions
export const getUserPermissions = (user) => {
  return user?.permissions || {};
};

// Check if user is admin
export const isAdmin = (user) => {
  return user?.role === 'admin';
};

// Check if user is msharika
export const isMsharika = (user) => {
  return user?.role === 'msharika';
};

// Check if user is mchungaji
export const isMchungaji = (user) => {
  return user?.role === 'mchungaji';
};

// Check if user is mzee
export const isMzee = (user) => {
  return user?.role === 'mzee';
};
