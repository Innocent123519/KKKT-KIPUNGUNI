const mongoose = require('mongoose');

const contributionSchema = new mongoose.Schema({
  // Contribution Details
  memberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member',
    required: true
  },

  type: {
    type: String,
    enum: ['TITHE', 'OFFERING', 'BUILDING', 'MEMBERSHIP', 'SPECIAL'],
    required: true
  },

  amount: {
    type: Number,
    required: true,
    min: 0
  },

  // Payment Information
  paymentMethod: {
    type: String,
    enum: ['CASH', 'CARD', 'BANK_TRANSFER', 'MOBILE_MONEY', 'CHEQUE'],
    required: true
  },

  paymentDate: {
    type: Date,
    required: true,
    default: Date.now
  },

  // Card/Receipt Information
  cardNumber: {
    type: String,
    sparse: true // Only for matoleo tracking
  },

  transactionId: {
    type: String,
    sparse: true,
    unique: true
  },

  reference: {
    type: String,
    sparse: true
  },

  // Status
  status: {
    type: String,
    enum: ['PENDING', 'COMPLETED', 'FAILED', 'CANCELLED'],
    default: 'COMPLETED'
  },

  // Recorded By
  recordedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User' // Treasurer or Elder
  },

  // Notes
  notes: {
    type: String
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
contributionSchema.index({ memberId: 1, paymentDate: -1 });
contributionSchema.index({ type: 1, paymentDate: -1 });
contributionSchema.index({ 'recordedBy': 1 });
contributionSchema.index({ transactionId: 1 });

module.exports = mongoose.model('Contribution', contributionSchema);
