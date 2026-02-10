const mongoose = require('mongoose');

const treasurerSchema = new mongoose.Schema({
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

  // Treasurer Information
  appointmentDate: {
    type: Date
  },

  yearsOfService: {
    type: Number,
    default: 0
  },

  // Financial Oversight
  responsibleFor: {
    communities: [String], // Community names they manage finances for
    committees: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Committee'
    }]
  },

  // Areas of Responsibility
  responsibilities: {
    canRecordContributions: {
      type: Boolean,
      default: true
    },
    canRecordFinancialTransactions: {
      type: Boolean,
      default: true
    },
    canTrackDebts: {
      type: Boolean,
      default: true
    },
    canTrackPayments: {
      type: Boolean,
      default: true
    },
    canGenerateFinancialReports: {
      type: Boolean,
      default: true
    },
    canGenerateMatoleoReports: {
      type: Boolean,
      default: true
    },
    canViewDebtStatus: {
      type: Boolean,
      default: true
    },
    canApprovePayments: {
      type: Boolean,
      default: false
    }
  },

  // Bank Account Information
  bankAccount: {
    accountName: String,
    accountNumber: String,
    bankName: String,
    accountType: String
  },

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
    enum: ['ACTIVE', 'INACTIVE', 'ON_LEAVE'],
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
treasurerSchema.index({ memberId: 1 });
treasurerSchema.index({ userId: 1 });
treasurerSchema.index({ status: 1 });

module.exports = mongoose.model('Treasurer', treasurerSchema);
