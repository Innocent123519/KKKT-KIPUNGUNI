const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  // Personal Information
  personalInfo: {
    firstName: {
      type: String,
      required: true,
      trim: true
    },
    lastName: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    phone: {
      type: String,
      required: true
    },
    dateOfBirth: {
      type: Date
    },
    profileImage: {
      type: String, // URL or path to profile image
      default: null
    }
  },

  // Card Information (Unique Identifier)
  cardInfo: {
    cardNumber: {
      type: String,
      unique: true,
      required: true,
      trim: true,
      match: /^\d{6,12}$/ // Digits only, 6-12 characters
    },
    cardIssueDate: {
      type: Date,
      default: Date.now
    },
    cardExpiryDate: {
      type: Date
    }
  },

  // Membership Details
  membershipInfo: {
    membershipNumber: {
      type: String,
      unique: true,
      sparse: true
    },
    communityName: {
      type: String,
      required: true
    },
    dateOfRegistration: {
      type: Date,
      default: Date.now
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE', 'DECEASED', 'SUSPENDED'],
      default: 'ACTIVE'
    }
  },

  // Spiritual Status
  spiritualStatus: {
    isBaptized: {
      type: Boolean,
      default: false
    },
    baptismDate: {
      type: Date
    },
    isConfirmed: {
      type: Boolean,
      default: false
    },
    confirmationDate: {
      type: Date
    }
  },

  // Family Information
  familyInfo: {
    maritalStatus: {
      type: String,
      enum: ['SINGLE', 'MARRIED', 'DIVORCED', 'WIDOWED', 'NOT_SPECIFIED'],
      default: 'NOT_SPECIFIED'
    },
    spouseName: {
      type: String
    },
    numberOfChildren: {
      type: Number,
      default: 0
    },
    children: [{
      name: String,
      dateOfBirth: Date
    }]
  },

  // Building/Pledge Information
  building: {
    hasPledged: {
      type: Boolean,
      default: false
    },
    pledgeAmount: {
      type: Number,
      default: 0
    },
    buildingContribution: {
      type: Number,
      default: 0
    }
  },

  // Membership Reinforcement (Usharika)
  // Dependents Information (Wategemezi)
  dependents: [{
    name: {
      type: String,
      required: true
    },
    relationship: {
      type: String,
      enum: ['CHILD', 'PARENT', 'SIBLING', 'GRANDCHILD', 'OTHER']
    },
    age: Number,
    education: String,
    employment: String,
    notes: String
  }],

  // Contact & Communication
  contact: {
    primaryPhone: {
      type: String,
      required: true
    },
    secondaryPhone: String,
    email: {
      type: String,
      lowercase: true
    },
    physicalAddress: {
      street: String,
      ward: String,
      district: String,
      region: String
    },
    emergencyContact: {
      name: String,
      phone: String,
      relationship: String
    }
  },

  // Education & Skills
  education: {
    level: {
      type: String,
      enum: ['PRIMARY', 'SECONDARY', 'TERTIARY', 'UNIVERSITY', 'OTHER']
    },
    institution: String,
    fieldOfStudy: String,
    yearsCompleted: Number,
    skills: [String],
    languages: [String],
    professionalCertifications: [String]
  },

  // Church Service Participation
  churchServices: {
    servicesAttended: {
      type: Number,
      default: 0
    },
    lastAttendanceDate: Date,
    roles: [{
      role: String,
      startDate: Date,
      endDate: Date,
      isActive: Boolean
    }],
    volunteering: [{
      service: String,
      frequency: String,
      startDate: Date,
      hoursPerMonth: Number
    }],
    attendancePercentage: {
      type: Number,
      default: 0
    }
  },

  // Annual Pledges (Ahadi kwa Mwaka)
  annualPledges: {
    year: {
      type: Number,
      default: () => new Date().getFullYear()
    },
    monthlyPledge: Number,
    specialPledges: [{
      name: String,
      amount: Number,
      description: String,
      dueDate: Date,
      isPaid: Boolean
    }],
    totalAnnualPledge: Number,
    paidSoFar: {
      type: Number,
      default: 0
    }
  },

  membershipReinforcement: {
    currentAmount: {
      type: Number,
      default: 0
    },
    targetAmount: {
      type: Number
    },
    status: {
      type: String,
      enum: ['PENDING', 'IN_PROGRESS', 'COMPLETED'],
      default: 'PENDING'
    }
  },

  // Pending Status
  pendingStatus: {
    hasPendingDebts: {
      type: Boolean,
      default: false
    },
    pendingAmount: {
      type: Number,
      default: 0
    },
    newPledges: [{
      amount: Number,
      description: String,
      dateCreated: {
        type: Date,
        default: Date.now
      }
    }]
  },

  // Groups and Committees
  groupsMemberships: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group'
  }],

  committeesMemberships: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Committee'
  }],

  // Contributions History
  contributions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Contribution'
  }],

  // User Account Reference
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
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
memberSchema.index({ 'personalInfo.email': 1 });
memberSchema.index({ 'membershipInfo.membershipNumber': 1 });
memberSchema.index({ 'membershipInfo.communityName': 1 });
memberSchema.index({ 'membershipInfo.status': 1 });

module.exports = mongoose.model('Member', memberSchema);
