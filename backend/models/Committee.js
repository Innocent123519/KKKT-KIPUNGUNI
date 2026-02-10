const mongoose = require('mongoose');

const committeeSchema = new mongoose.Schema({
  // Committee Information
  name: {
    type: String,
    required: true,
    trim: true
  },

  description: {
    type: String
  },

  type: {
    type: String,
    enum: ['FINANCE', 'WORSHIP', 'OUTREACH', 'EDUCATION', 'PASTORAL_CARE', 'ADMINISTRATION', 'BUILDING', 'OTHER'],
    required: true
  },

  // Leadership
  chairperson: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member',
    required: true
  },

  viceChairperson: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member'
  },

  secretary: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member'
  },

  treasurer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member'
  },

  // Members
  members: [{
    memberId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Member'
    },
    position: String,
    joinDate: {
      type: Date,
      default: Date.now
    }
  }],

  // Committee Details
  communityName: {
    type: String,
    required: true
  },

  meetingSchedule: {
    day: String,
    time: String,
    frequency: String // WEEKLY, MONTHLY, QUARTERLY
  },

  // Responsibilities/Tasks
  responsibilities: [String],

  // Status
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
committeeSchema.index({ communityName: 1 });
committeeSchema.index({ type: 1 });
committeeSchema.index({ status: 1 });

module.exports = mongoose.model('Committee', committeeSchema);
