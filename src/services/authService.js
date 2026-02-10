// Authentication Service
// This service handles user authentication and authorization

// Predefined users with their credentials and permissions
const DEFAULT_USERS = [
  {
    id: 1,
    name: 'Admin System',
    email: 'admin123@gmil.com',
    password: 'jaysen12',
    role: 'admin',
    joinDate: '2024-01-01',
    permissions: {
      members: ['create', 'read', 'update', 'delete'],
      finance: ['create', 'read', 'update', 'delete'],
      events: ['create', 'read', 'update', 'delete'],
      settings: ['create', 'read', 'update', 'delete'],
      reports: ['create', 'read', 'update', 'delete'],
      users: ['create', 'read', 'update', 'delete'],
      matoleo: ['create', 'read', 'update', 'delete']
    }
  },
  {
    id: 2,
    name: 'Katibu',
    email: 'admin123@gmail.com',
    password: 'jaysen12',
    role: 'katibu',
    joinDate: '2024-01-01',
    permissions: {
      members: ['read', 'update', 'create'],
      finance: ['read', 'create'],
      events: ['read', 'create', 'update'],
      reports: ['read', 'create'],
      matoleo: ['read', 'create']
    }
  },
  {
    id: 3,
    name: 'Mhasibu',
    email: 'mhasibu123@gmail.com',
    password: 'jaysen12',
    role: 'mhasibu',
    joinDate: '2024-01-01',
    permissions: {
      members: ['read', 'update'],
      finance: ['read', 'create', 'update', 'delete'],
      events: ['read'],
      reports: ['read', 'create', 'update', 'delete'],
      matoleo: ['read', 'create', 'update', 'delete']
    }
  },
  {
    id: 4,
    name: 'Mchungaji',
    email: 'mchungaji123@gmail.com',
    password: 'jaysen12',
    role: 'mchungaji',
    joinDate: '2024-01-01',
    permissions: {
      members: ['create', 'read', 'update'],
      finance: ['create', 'read', 'update'],
      events: ['create', 'read', 'update', 'delete'],
      reports: ['create', 'read'],
      matoleo: ['create', 'read', 'update', 'delete']
    }
  },
  {
    id: 5,
    name: 'Mzee wa Kanisa',
    email: 'mzee123@gmail.com',
    password: 'jaysen12',
    role: 'mzee',
    joinDate: '2024-01-01',
    permissions: {
      members: ['read', 'update', 'create'],
      finance: ['read'],
      events: ['read', 'create', 'update', 'delete'],
      reports: ['read'],
      matoleo: ['read']
    }
  }
];

// Get msharika users from localStorage
const getMsharikaUsers = () => {
  return JSON.parse(localStorage.getItem('registered_msharika_users') || '[]');
};

// Login user - supports both email and card number
export const loginUser = async (identifier, password, loginMethod = 'email') => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let user = null;
      
      if (loginMethod === 'email') {
        // Check in default users
        user = DEFAULT_USERS.find(u => u.email === identifier && u.password === password);
        
        // If not found in default users, check registered msharika users
        if (!user) {
          const msharikaUsers = getMsharikaUsers();
          user = msharikaUsers.find(u => u.email === identifier && u.password === password);
        }
      } else if (loginMethod === 'card') {
        // Check by card number in registered users
        const msharikaUsers = getMsharikaUsers();
        user = msharikaUsers.find(u => u.cardNumber === identifier && u.password === password);
      }
      
      if (user) {
        const userData = {
          id: user.id,
          firstName: user.name || user.firstName,
          lastName: user.lastName || '',
          email: user.email,
          cardNumber: user.cardNumber,
          role: user.role,
          joinDate: user.joinDate,
          permissions: user.permissions
        };
        
        resolve({
          success: true,
          user: userData,
          token: 'token_' + Date.now() + '_' + user.id
        });
      } else {
        const errorMsg = loginMethod === 'email' 
          ? 'Barua pepe au nenosiri si sahihi.' 
          : 'Namba ya kadi au nenosiri si sahihi.';
        reject({
          success: false,
          message: errorMsg
        });
      }
    }, 1000);
  });
};

// Check if user has permission
export const hasPermission = (user, resource, action) => {
  if (!user || !user.permissions) return false;
  
  const resourcePermissions = user.permissions[resource];
  return resourcePermissions && resourcePermissions.includes(action);
};

// Get all default users (for admin to manage)
export const getAllUsers = () => {
  return DEFAULT_USERS.map(u => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    joinDate: u.joinDate
  }));
};

// Verify token
export const verifyToken = (token) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const isValid = token && token.startsWith('token_');
      resolve(isValid);
    }, 500);
  });
};

// Register new msharika user with comprehensive data and card number
export const registerMsharika = async (userData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const { email, password, firstName, lastName, cardNumber } = userData;
      
      // Check if email already exists
      const emailExists = DEFAULT_USERS.some(u => u.email === email);
      if (emailExists) {
        reject({
          success: false,
          message: 'Barua pepe hii tayari imeandikishwa.'
        });
        return;
      }

      // Get existing registered users from localStorage
      const registeredUsers = JSON.parse(localStorage.getItem('registered_msharika_users') || '[]');
      
      // Check if email exists in registered users too
      if (registeredUsers.some(u => u.email === email)) {
        reject({
          success: false,
          message: 'Barua pepe hii tayari imeandikishwa.'
        });
        return;
      }

      // Check if card number exists
      if (cardNumber && registeredUsers.some(u => u.cardNumber === cardNumber)) {
        reject({
          success: false,
          message: 'Namba ya kadi hii tayari imeandikishwa.'
        });
        return;
      }

      // Create new user with comprehensive data
      const newUser = {
        id: Date.now(),
        firstName: firstName,
        lastName: lastName,
        name: `${firstName} ${lastName}`,
        email: email,
        password: password,
        cardNumber: cardNumber,
        role: 'msharika',
        joinDate: new Date().toISOString().split('T')[0],
        // Store additional registration data
        personalInfo: userData.personalInfo || {},
        dependents: userData.dependents || [],
        contact: userData.contact || {},
        education: userData.education || {},
        churchServices: userData.churchServices || [],
        pledges: userData.pledges || {},
        permissions: {
          members: ['read'],
          finance: ['read'],
          events: ['read'],
          reports: ['read'],
          matoleo: ['read']
        }
      };

      // Save to localStorage
      registeredUsers.push(newUser);
      localStorage.setItem('registered_msharika_users', JSON.stringify(registeredUsers));

      resolve({
        success: true,
        message: 'Usajili umekamilika! Sasa unaweza kuingia.',
        user: {
          id: newUser.id,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: newUser.email,
          cardNumber: newUser.cardNumber,
          role: newUser.role,
          joinDate: newUser.joinDate
        }
      });
    }, 1500);
  });
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem('church_user');
  localStorage.removeItem('church_token');
};
