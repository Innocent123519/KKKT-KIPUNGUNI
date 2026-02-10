const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // Basic Information
  email: {
    type: String,
    lowercase: true,
    trim: true
  },
  
  cardNumber: {
    type: String,
    trim: true,
    sparse: true
  },
  
  password: {
    type: String,
    required: true,
    minlength: 6
  },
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
  phone: {
    type: String
  },
  profileImage: {
    type: String,
    default: null
  },

  // User Role
  role: {
    type: String,
    enum: ['MSHARIKA', 'MZEE', 'MCHUNGAJI', 'MHASIBU', 'ADMIN'],
    required: true,
    default: 'MSHARIKA'
  },

  // Login Options
  loginMethod: {
    type: String,
    enum: ['EMAIL', 'CARD_NUMBER', 'BOTH'],
    default: 'BOTH'
  },

  // Email uniqueness (only required if using email login)
  email: {
    type: String,
    lowercase: true,
    trim: true,
    unique: true,
    sparse: true
  },

  // Role-specific References
  roleData: {
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Member'
    },
    elder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Elder'
    },
    pastor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Pastor'
    },
    treasurer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Treasurer'
    },
    admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin'
    }
  },

  // Account Status
  status: {
    type: String,
    enum: ['ACTIVE', 'INACTIVE', 'SUSPENDED', 'PENDING_VERIFICATION'],
    default: 'ACTIVE'
  },

  // Email Verification
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  emailVerificationToken: {
    type: String,
    select: false
  },
  emailVerificationExpires: {
    type: Date,
    select: false
  },

  // Password Reset
  passwordResetToken: {
    type: String,
    select: false
  },
  passwordResetExpires: {
    type: Date,
    select: false
  },

  // Last Login
  lastLogin: {
    type: Date
  },

  // Permissions (for fine-grained access control)
  permissions: [{
    type: String
  }],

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

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to get user data
userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  delete user.emailVerificationToken;
  delete user.passwordResetToken;
  return user;
};

module.exports = mongoose.model('User', userSchema);
