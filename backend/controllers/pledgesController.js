const Pledge = require('../models/Pledge');
const Member = require('../models/Member');

// @desc    Get all pledges
// @route   GET /api/pledges
exports.getAllPledges = async (req, res) => {
  try {
    const { status, type, memberId } = req.query;
    let query = { deletedAt: null };

    if (status) {
      query.status = status;
    }

    if (type) {
      query.type = type;
    }

    if (memberId) {
      query.memberId = memberId;
    }

    const pledges = await Pledge.find(query)
      .populate('memberId', 'personalInfo membershipInfo')
      .populate('recordedBy', 'firstName lastName')
      .sort({ pledgeDate: -1 });

    res.status(200).json({
      success: true,
      count: pledges.length,
      data: pledges
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single pledge
// @route   GET /api/pledges/:id
exports.getPledge = async (req, res) => {
  try {
    const pledge = await Pledge.findById(req.params.id)
      .populate('memberId')
      .populate('recordedBy');

    if (!pledge) {
      return res.status(404).json({
        success: false,
        message: 'Ahadi hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      data: pledge
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new pledge
// @route   POST /api/pledges
exports.createPledge = async (req, res) => {
  try {
    const {
      memberId,
      type,
      amount,
      expectedPaymentDate,
      installments,
      description,
      notes
    } = req.body;

    // Validate required fields
    if (!memberId || !type || !amount) {
      return res.status(400).json({
        success: false,
        message: 'Taarifa za muhimu zinakosekana'
      });
    }

    // Check if member exists
    const member = await Member.findById(memberId);
    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Mwanachama hajafutanwa'
      });
    }

    const pledge = await Pledge.create({
      memberId,
      type,
      amount,
      amountRemaining: amount,
      expectedPaymentDate,
      installments: installments || [],
      description,
      status: 'PENDING',
      recordedBy: req.user?.id,
      notes
    });

    // Update member's pending pledges
    const newPledge = {
      amount,
      description: description || type,
      dateCreated: new Date()
    };

    await Member.findByIdAndUpdate(
      memberId,
      {
        $push: { 'pendingStatus.newPledges': newPledge },
        'pendingStatus.hasPendingDebts': true
      }
    );

    await pledge.populate('memberId').populate('recordedBy');

    res.status(201).json({
      success: true,
      message: 'Ahadi imeongezwa kwa mafaniko',
      data: pledge
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update pledge
// @route   PATCH /api/pledges/:id
exports.updatePledge = async (req, res) => {
  try {
    const pledge = await Pledge.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('memberId').populate('recordedBy');

    if (!pledge) {
      return res.status(404).json({
        success: false,
        message: 'Ahadi hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Ahadi amerajieshwa kwa mafaniko',
      data: pledge
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Record pledge payment
// @route   PATCH /api/pledges/:id/payment
exports.recordPledgePayment = async (req, res) => {
  try {
    const { amountPaid, installmentIndex } = req.body;

    if (!amountPaid || amountPaid <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Kiasi cha malipo sio sahihi'
      });
    }

    let pledge = await Pledge.findById(req.params.id);

    if (!pledge) {
      return res.status(404).json({
        success: false,
        message: 'Ahadi hajafutanwa'
      });
    }

    // Update pledge payment
    pledge.amountPaid += amountPaid;
    pledge.amountRemaining = pledge.amount - pledge.amountPaid;

    // Update installment if provided
    if (installmentIndex !== undefined && pledge.installments[installmentIndex]) {
      pledge.installments[installmentIndex].paidDate = new Date();
      pledge.installments[installmentIndex].status = 'PAID';
    }

    // Update pledge status
    if (pledge.amountRemaining <= 0) {
      pledge.status = 'COMPLETED';
      pledge.completedDate = new Date();
    } else if (pledge.amountPaid > 0) {
      pledge.status = 'PARTIAL';
    }

    pledge.updatedAt = Date.now();
    await pledge.save();

    await pledge.populate('memberId').populate('recordedBy');

    res.status(200).json({
      success: true,
      message: 'Malipo ya ahadi yameandikwa kwa mafaniko',
      data: pledge
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete pledge
// @route   DELETE /api/pledges/:id
exports.deletePledge = async (req, res) => {
  try {
    const pledge = await Pledge.findByIdAndUpdate(
      req.params.id,
      { deletedAt: Date.now() },
      { new: true }
    );

    if (!pledge) {
      return res.status(404).json({
        success: false,
        message: 'Ahadi hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Ahadi imefutwa kwa mafaniko',
      data: pledge
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get pledge summary
// @route   GET /api/pledges/summary/stats
exports.getPledgeSummary = async (req, res) => {
  try {
    const pledges = await Pledge.find({ deletedAt: null })
      .populate('memberId', 'membershipInfo');

    const summary = {
      total: pledges.length,
      byStatus: {
        PENDING: 0,
        PARTIAL: 0,
        COMPLETED: 0
      },
      byType: {},
      totalPledged: 0,
      totalPaid: 0,
      totalRemaining: 0
    };

    pledges.forEach(p => {
      summary.byStatus[p.status]++;

      if (!summary.byType[p.type]) {
        summary.byType[p.type] = {
          count: 0,
          totalAmount: 0,
          totalPaid: 0,
          totalRemaining: 0
        };
      }

      summary.byType[p.type].count++;
      summary.byType[p.type].totalAmount += p.amount;
      summary.byType[p.type].totalPaid += p.amountPaid;
      summary.byType[p.type].totalRemaining += p.amountRemaining;

      summary.totalPledged += p.amount;
      summary.totalPaid += p.amountPaid;
      summary.totalRemaining += p.amountRemaining;
    });

    res.status(200).json({
      success: true,
      data: summary
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
