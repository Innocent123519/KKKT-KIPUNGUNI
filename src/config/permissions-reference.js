// Permission Configuration Reference
// This shows the exact permission structure for each role

const ROLE_PERMISSIONS = {
  admin: {
    id: 1,
    name: 'Admin System',
    email: 'selestineanley147@gmail.com',
    password: 'jaysen4831',
    role: 'admin',
    
    // Complete CRUD for everything
    permissions: {
      members: ['create', 'read', 'update', 'delete'],
      finance: ['create', 'read', 'update', 'delete'],
      events: ['create', 'read', 'update', 'delete'],
      settings: ['create', 'read', 'update', 'delete'],
      reports: ['create', 'read', 'update', 'delete'],
      users: ['create', 'read', 'update', 'delete'],
      matoleo: ['create', 'read', 'update', 'delete']
    },
    
    // Dashboard Features
    features: {
      canAddMembers: true,
      canEditMembers: true,
      canDeleteMembers: true,
      canAddFinance: true,
      canEditFinance: true,
      canDeleteFinance: true,
      canManageEvents: true,
      canGenerateReports: true,
      canAccessSettings: true,
      canManageUsers: true,
      canRecordMatoleo: true,
      canEditMatoleo: true,
      canDeleteMatoleo: true
    }
  },

  mchungaji: {
    id: 3,
    name: 'Mchungaji',
    email: 'mchungaji@church.com',
    password: 'mchungaji2024',
    role: 'mchungaji',
    
    // Selective CRUD (no delete for members/finance)
    permissions: {
      members: ['create', 'read', 'update'],         // No delete
      finance: ['create', 'read', 'update'],         // No delete
      events: ['create', 'read', 'update', 'delete'], // Full CRUD
      reports: ['create', 'read'],                   // No edit/delete
      matoleo: ['create', 'read', 'update', 'delete'] // Full CRUD
    },
    
    // Dashboard Features
    features: {
      canAddMembers: true,
      canEditMembers: true,
      canDeleteMembers: false,
      canAddFinance: true,
      canEditFinance: true,
      canDeleteFinance: false,
      canManageEvents: true,
      canGenerateReports: true,
      canAccessSettings: false,
      canRecordMatoleo: true,
      canEditMatoleo: true,
      canDeleteMatoleo: true,
      
      reportTypes: [
        'Monthly Contributions',
        'Growth Analysis',
        'Per-Member Statement',
        'Detailed Financial Analysis'
      ]
    }
  },

  mzee: {
    id: 2,
    name: 'Mzee wa Kanisa',
    email: 'mzee@church.com',
    password: 'mzee2024',
    role: 'mzee',
    
    // Limited read with create/update for events
    permissions: {
      members: ['read', 'update'],         // No create/delete
      finance: ['read'],                   // Read only
      events: ['create', 'read', 'update'], // No delete
      reports: ['read']                    // Read only
    },
    
    // Dashboard Features
    features: {
      canAddMembers: false,
      canEditMembers: true,
      canDeleteMembers: false,
      canAddFinance: false,
      canEditFinance: false,
      canDeleteFinance: false,
      canCreateEvents: true,
      canEditEvents: true,
      canDeleteEvents: false,
      canViewReports: true,
      canGenerateReports: false,
      
      responsibilities: [
        'Member oversight',
        'Event organization',
        'Member approval',
        'Pastoral guidance',
        'Financial monitoring (read-only)'
      ]
    }
  }
};

// Usage Examples:

// Check if user can delete members
function canDeleteMembers(user) {
  return user.permissions.members.includes('delete');
}

// Get user features
function getUserFeatures(role) {
  return ROLE_PERMISSIONS[role].features;
}

// Check specific permission
function hasPermission(user, resource, action) {
  return user.permissions[resource]?.includes(action) || false;
}

// Export for use in components
module.exports = {
  ROLE_PERMISSIONS,
  canDeleteMembers,
  getUserFeatures,
  hasPermission
};

/*
═══════════════════════════════════════════════════════════════════════════

PERMISSION BREAKDOWN BY ROLE:

ADMIN (selestineanley147@gmail.com / jaysen4831):
─────────────────────────────────────────────────
✅ Members:        Create, Read, Update, Delete
✅ Finance:        Create, Read, Update, Delete
✅ Events:         Create, Read, Update, Delete
✅ Matoleo:        Create, Read, Update, Delete
✅ Settings:       Create, Read, Update, Delete
✅ Reports:        Create, Read, Update, Delete
✅ User Management: Full Control

Special Admin Features:
- System Settings Access
- Database Backup/Restore
- User Account Management
- All Report Types


MCHUNGAJI (mchungaji@church.com / mchungaji2024):
──────────────────────────────────────────────────
✅ Members:   Create, Read, Update (NO Delete)
✅ Finance:   Create, Read, Update (NO Delete)
✅ Events:    Create, Read, Update, Delete
✅ Matoleo:   Create, Read, Update, Delete (FULL CRUD)
✅ Reports:   Create, Read (NO Edit/Delete)

Special Mchungaji Features:
- Full Matoleo Management
- Report Generation
- Event Management
- Member Registration & Update


MZEE WA KANISA (mzee@church.com / mzee2024):
────────────────────────────────────────────
✅ Members:   Read, Update (NO Create/Delete)
✅ Finance:   Read Only (NO Write/Delete)
✅ Events:    Create, Read, Update (NO Delete)
✅ Reports:   Read Only

Special Mzee Features:
- Limited Member Management
- Event Organization
- Member Approval & Guidance
- Financial Oversight (Read-Only)

═══════════════════════════════════════════════════════════════════════════
*/
