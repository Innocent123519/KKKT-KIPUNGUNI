const mongoose = require('mongoose');

const elderSchema = new mongoose.Schema({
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

  // Elder Information
  ordainationDate: {
    type: Date
  },

  yearsOfService: {
    type: Number,
    default: 0
  },

  // Responsibilities
  assignedGroups: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group'
  }],

  assignedCommittees: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Committee'
  }],

  // Areas of Responsibility
  responsibilities: {
    canManageMembers: {
      type: Boolean,
      default: true
    },
    canRecordContributions: {
      type: Boolean,
      default: true
    },
    canVerifyMembers: {
      type: Boolean,
      default: true
    },
    canManageGroups: {
      type: Boolean,
      default: true
    },
    canManageCommittees: {
      type: Boolean,
      default: true
    },
    canGenerateReports: {
      type: Boolean,
      default: true
    }
  },

  // Members Under Elder's Supervision
  supervisedMembers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member'
  }],

  // Contact Information
  office: {
    type: String
  },

  officePhone: {
    type: String
  },

  // Status
  status: {
    type: String,
    enum: ['ACTIVE', 'INACTIVE', 'RETIRED'],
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
elderSchema.index({ memberId: 1 });
elderSchema.index({ userId: 1 });
elderSchema.index({ status: 1 });

module.exports = mongoose.model('Elder', elderSchema);
