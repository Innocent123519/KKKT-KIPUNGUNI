const mongoose = require('mongoose');

const pastorSchema = new mongoose.Schema({
  // Reference to Member
  memberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member',
    required: true,
    unique: true
  },

  // Reference to User Account
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },

  // Pastor Information
  ordainationDate: {
    type: Date
  },

  yearsOfService: {
    type: Number,
    default: 0
  },

  experience: {
    type: String
  },

  // Qualifications
  qualifications: [String],

  // Community/Parish Assigned
  assignedCommunities: [{
    type: String // Community names
  }],

  // Supervision Responsibilities
  supervisesElders: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Elder'
  }],

  supervisesMembers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member'
  }],

  // Areas of Responsibility
  responsibilities: {
    canManageElders: {
      type: Boolean,
      default: true
    },
    canManageMembers: {
      type: Boolean,
      default: true
    },
    canVerifyUsers: {
      type: Boolean,
      default: true
    },
    canChangeUserStatus: {
      type: Boolean,
      default: true
    },
    canDeleteUsers: {
      type: Boolean,
      default: true
    },
    canGenerateReports: {
      type: Boolean,
      default: true
    },
    canViewFinancialReports: {
      type: Boolean,
      default: true
    },
    canAnalyzeTrends: {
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

  residenceAddress: {
    type: String
  },

  // Status
  status: {
    type: String,
    enum: ['ACTIVE', 'INACTIVE', 'RETIRED', 'ON_LEAVE'],
    default: 'ACTIVE'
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
pastorSchema.index({ memberId: 1 });
pastorSchema.index({ userId: 1 });
pastorSchema.index({ status: 1 });
pastorSchema.index({ 'assignedCommunities': 1 });

module.exports = mongoose.model('Pastor', pastorSchema);
