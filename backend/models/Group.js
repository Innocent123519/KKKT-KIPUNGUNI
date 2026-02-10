const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema({
  // Group Information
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
    enum: ['CHOIR', 'YOUTH', 'WOMEN', 'MEN', 'SUNDAY_SCHOOL', 'PRAYER', 'COUNSELING', 'OTHER'],
    required: true
  },

  // Leadership
  leader: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member'
  },

  assistantLeader: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member'
  },

  secretary: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member'
  },

  // Members
  members: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member'
  }],

  // Group Details
  communityName: {
    type: String,
    required: true
  },

  meetingSchedule: {
    day: String,
    time: String,
    frequency: String // WEEKLY, MONTHLY, QUARTERLY
  },

  location: {
    type: String
  },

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
groupSchema.index({ communityName: 1 });
groupSchema.index({ type: 1 });
groupSchema.index({ status: 1 });

module.exports = mongoose.model('Group', groupSchema);
