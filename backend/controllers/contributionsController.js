const Contribution = require('../models/Contribution');
const Member = require('../models/Member');
const Pledge = require('../models/Pledge');

// @desc    Get all contributions
// @route   GET /api/contributions
exports.getAllContributions = async (req, res) => {
  try {
    const { type, startDate, endDate, memberId, community } = req.query;
    let query = { deletedAt: null };

    if (type) {
      query.type = type;
    }

    if (memberId) {
      query.memberId = memberId;
    }

    if (startDate || endDate) {
      query.paymentDate = {};
      if (startDate) {
        query.paymentDate.$gte = new Date(startDate);
      }
      if (endDate) {
        query.paymentDate.$lte = new Date(endDate);
      }
    }

    let contributions = await Contribution.find(query)
      .populate('memberId', 'personalInfo membershipInfo')
      .populate('recordedBy', 'firstName lastName')
      .sort({ paymentDate: -1 });

    // Filter by community if provided
    if (community) {
      contributions = contributions.filter(c => 
        c.memberId && c.memberId.membershipInfo.communityName === community
      );
    }

    // Calculate totals by type
    const totals = {};
    contributions.forEach(c => {
      if (!totals[c.type]) {
        totals[c.type] = 0;
      }
      totals[c.type] += c.amount;
    });

    res.status(200).json({
      success: true,
      count: contributions.length,
      totals,
      data: contributions
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single contribution
// @route   GET /api/contributions/:id
exports.getContribution = async (req, res) => {
  try {
    const contribution = await Contribution.findById(req.params.id)
      .populate('memberId')
      .populate('recordedBy');

    if (!contribution) {
      return res.status(404).json({
        success: false,
        message: 'Michango hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      data: contribution
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new contribution
// @route   POST /api/contributions
exports.createContribution = async (req, res) => {
  try {
    const {
      memberId,
      type,
      amount,
      paymentMethod,
      paymentDate,
      cardNumber,
      transactionId,
      reference,
      notes
    } = req.body;

    // Validate required fields
    if (!memberId || !type || !amount || !paymentMethod) {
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

    const contribution = await Contribution.create({
      memberId,
      type,
      amount,
      paymentMethod,
      paymentDate: paymentDate || Date.now(),
      cardNumber,
      transactionId,
      reference,
      status: 'COMPLETED',
      recordedBy: req.user?.id,
      notes
    });

    // Update member's pending status if needed
    if (member.pendingStatus.pendingAmount > 0) {
      const newPendingAmount = Math.max(0, member.pendingStatus.pendingAmount - amount);
      await Member.findByIdAndUpdate(
        memberId,
        {
          'pendingStatus.pendingAmount': newPendingAmount,
          'pendingStatus.hasPendingDebts': newPendingAmount > 0
        }
      );
    }

    await contribution.populate('memberId').populate('recordedBy');

    res.status(201).json({
      success: true,
      message: 'Michango imeongezwa kwa mafaniko',
      data: contribution
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update contribution
// @route   PATCH /api/contributions/:id
exports.updateContribution = async (req, res) => {
  try {
    const contribution = await Contribution.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('memberId').populate('recordedBy');

    if (!contribution) {
      return res.status(404).json({
        success: false,
        message: 'Michango hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Michango amerajieshwa kwa mafaniko',
      data: contribution
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete contribution
// @route   DELETE /api/contributions/:id
exports.deleteContribution = async (req, res) => {
  try {
    const contribution = await Contribution.findByIdAndUpdate(
      req.params.id,
      { deletedAt: Date.now() },
      { new: true }
    );

    if (!contribution) {
      return res.status(404).json({
        success: false,
        message: 'Michango hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Michango imefutwa kwa mafaniko',
      data: contribution
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get contribution summary
// @route   GET /api/contributions/summary/stats
exports.getContributionSummary = async (req, res) => {
  try {
    const { startDate, endDate, community } = req.query;
    let query = { deletedAt: null, status: 'COMPLETED' };

    if (startDate || endDate) {
      query.paymentDate = {};
      if (startDate) {
        query.paymentDate.$gte = new Date(startDate);
      }
      if (endDate) {
        query.paymentDate.$lte = new Date(endDate);
      }
    }

    let contributions = await Contribution.find(query)
      .populate('memberId', 'membershipInfo');

    // Filter by community if provided
    if (community) {
      contributions = contributions.filter(c => 
        c.memberId && c.memberId.membershipInfo.communityName === community
      );
    }

    const summary = {
      total: contributions.length,
      totalAmount: 0,
      byType: {},
      byMethod: {},
      topContributors: []
    };

    // Calculate totals and breakdowns
    contributions.forEach(c => {
      summary.totalAmount += c.amount;

      // By type
      if (!summary.byType[c.type]) {
        summary.byType[c.type] = { count: 0, amount: 0 };
      }
      summary.byType[c.type].count++;
      summary.byType[c.type].amount += c.amount;

      // By method
      if (!summary.byMethod[c.paymentMethod]) {
        summary.byMethod[c.paymentMethod] = { count: 0, amount: 0 };
      }
      summary.byMethod[c.paymentMethod].count++;
      summary.byMethod[c.paymentMethod].amount += c.amount;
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
