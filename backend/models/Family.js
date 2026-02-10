const mongoose = require('mongoose');

const familySchema = new mongoose.Schema({
  // Family Head
  primaryMemberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member',
    required: true
  },

  // Family Information
  familyName: {
    type: String,
    required: true,
    trim: true
  },

  // Family Members
  members: [{
    memberId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Member'
    },
    relationship: {
      type: String,
      enum: ['HEAD', 'SPOUSE', 'CHILD', 'PARENT', 'SIBLING', 'OTHER']
    },
    joinDate: {
      type: Date,
      default: Date.now
    }
  }],

  // Family Statistics
  totalMembers: {
    type: Number,
    default: 1
  },

  totalContributions: {
    type: Number,
    default: 0
  },

  // Family Status
  status: {
    type: String,
    enum: ['ACTIVE', 'INACTIVE'],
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
familySchema.index({ primaryMemberId: 1 });
familySchema.index({ familyName: 1 });
familySchema.index({ status: 1 });

module.exports = mongoose.model('Family', familySchema);
