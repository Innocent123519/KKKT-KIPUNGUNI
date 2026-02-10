const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  // Reference to User Account
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },

  // Admin Information
  appointmentDate: {
    type: Date
  },

  yearsOfService: {
    type: Number,
    default: 0
  },

  // Technical Expertise
  specializations: [String], // Database, Security, API, etc.

  // Areas of Responsibility
  responsibilities: {
    canManageUsers: {
      type: Boolean,
      default: true
    },
    canCreateUsers: {
      type: Boolean,
      default: true
    },
    canDeleteUsers: {
      type: Boolean,
      default: true
    },
    canResetPasswords: {
      type: Boolean,
      default: true
    },
    canManageSystemSettings: {
      type: Boolean,
      default: true
    },
    canViewSystemLogs: {
      type: Boolean,
      default: true
    },
    canManageBackups: {
      type: Boolean,
      default: true
    },
    canManageDatabase: {
      type: Boolean,
      default: true
    },
    canManageRoles: {
      type: Boolean,
      default: true
    },
    canViewSecurityLogs: {
      type: Boolean,
      default: true
    },
    canProvideSupport: {
      type: Boolean,
      default: true
    }
  },

  // Contact Information
  office: {
    type: String
  },

  officePhone: {
    type: String
  },

  // System Access
  hasFullAccess: {
    type: Boolean,
    default: true
  },

  ipWhitelist: [String], // IP addresses allowed for admin access

  // Status
  status: {
    type: String,
    enum: ['ACTIVE', 'INACTIVE'],
    default: 'ACTIVE'
  },

  // Activity Log
  lastLogin: {
    type: Date
  },

  loginAttempts: {
    type: Number,
    default: 0
  },

  // System Fields
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  deletedAt: {
    type: Date,
    default: null
  }
});

// Index for faster queries
adminSchema.index({ userId: 1 });
adminSchema.index({ status: 1 });

module.exports = mongoose.model('Admin', adminSchema);
