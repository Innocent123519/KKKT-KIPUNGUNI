const mongoose = require('mongoose');

const pledgeSchema = new mongoose.Schema({
  // Pledge Details
  memberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member',
    required: true
  },

  type: {
    type: String,
    enum: ['BUILDING', 'MEMBERSHIP_REINFORCEMENT', 'SPECIAL_PROJECT'],
    required: true
  },

  amount: {
    type: Number,
    required: true,
    min: 0
  },

  // Pledge Status
  status: {
    type: String,
    enum: ['PENDING', 'PARTIAL', 'COMPLETED'],
    default: 'PENDING'
  },

  // Amount Paid So Far
  amountPaid: {
    type: Number,
    default: 0
  },

  amountRemaining: {
    type: Number
  },

  // Dates
  pledgeDate: {
    type: Date,
    required: true,
    default: Date.now
  },

  expectedPaymentDate: {
    type: Date
  },

  completedDate: {
    type: Date
  },

  // Payment Installments
  installments: [{
    amount: Number,
    dueDate: Date,
    paidDate: Date,
    status: {
      type: String,
      enum: ['PENDING', 'PAID'],
      default: 'PENDING'
    }
  }],

  // Notes and Description
  description: {
    type: String
  },

  notes: {
    type: String
  },

  // Recorded By
  recordedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User' // Elder or Treasurer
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
pledgeSchema.index({ memberId: 1 });
pledgeSchema.index({ type: 1 });
pledgeSchema.index({ status: 1 });
pledgeSchema.index({ pledgeDate: -1 });

module.exports = mongoose.model('Pledge', pledgeSchema);
