const Member = require('../models/Member');
const User = require('../models/User');
const Contribution = require('../models/Contribution');
const Pledge = require('../models/Pledge');
const Group = require('../models/Group');
const Committee = require('../models/Committee');

// @desc    Get all members
// @route   GET /api/members
exports.getAllMembers = async (req, res) => {
  try {
    const { status, community, search } = req.query;
    let query = { deletedAt: null };

    if (status) {
      query['membershipInfo.status'] = status;
    }

    if (community) {
      query['membershipInfo.communityName'] = community;
    }

    if (search) {
      query.$or = [
        { 'personalInfo.firstName': { $regex: search, $options: 'i' } },
        { 'personalInfo.lastName': { $regex: search, $options: 'i' } },
        { 'personalInfo.email': { $regex: search, $options: 'i' } },
        { 'personalInfo.phone': { $regex: search, $options: 'i' } }
      ];
    }

    const members = await Member.find(query)
      .populate('groupsMemberships')
      .populate('committeesMemberships')
      .populate('contributions')
      .sort({ 'membershipInfo.dateOfRegistration': -1 });

    res.status(200).json({
      success: true,
      count: members.length,
      data: members
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single member
// @route   GET /api/members/:id
exports.getMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id)
      .populate('groupsMemberships')
      .populate('committeesMemberships')
      .populate('contributions')
      .populate('user');

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Mwanachama hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      data: member
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new member
// @route   POST /api/members
exports.createMember = async (req, res) => {
  try {
    const {
      personalInfo,
      membershipInfo,
      spiritualStatus,
      familyInfo,
      building,
      membershipReinforcement,
      userId
    } = req.body;

    // Validate required fields
    if (!personalInfo || !membershipInfo) {
      return res.status(400).json({
        success: false,
        message: 'Taarifa za kibinafsi na usharika ni muhimu'
      });
    }

    const member = await Member.create({
      personalInfo,
      membershipInfo,
      spiritualStatus: spiritualStatus || {},
      familyInfo: familyInfo || {},
      building: building || {},
      membershipReinforcement: membershipReinforcement || {},
      user: userId
    });

    await member.populate('user');

    res.status(201).json({
      success: true,
      message: 'Mwanachama ameundwa kwa mafaniko',
      data: member
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update member
// @route   PATCH /api/members/:id
exports.updateMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('groupsMemberships')
     .populate('committeesMemberships')
     .populate('contributions')
     .populate('user');

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Mwanachama hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Mwanachama amerajieshwa kwa mafaniko',
      data: member
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete member
// @route   DELETE /api/members/:id
exports.deleteMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(
      req.params.id,
      { deletedAt: Date.now() },
      { new: true }
    );

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Mwanachama hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Mwanachama wamefutwa kwa mafaniko',
      data: member
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update member status
// @route   PATCH /api/members/:id/status
exports.updateMemberStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['ACTIVE', 'INACTIVE', 'DECEASED', 'SUSPENDED'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Hadhi ya wanachama sio sahihi'
      });
    }

    const member = await Member.findByIdAndUpdate(
      req.params.id,
      { 'membershipInfo.status': status, updatedAt: Date.now() },
      { new: true }
    );

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Mwanachama hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      message: `Hadhi ya wanachama imebadilishwa kuwa ${status}`,
      data: member
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get member contribution history
// @route   GET /api/members/:id/contributions
exports.getMemberContributionHistory = async (req, res) => {
  try {
    const contributions = await Contribution.find({
      memberId: req.params.id,
      deletedAt: null
    }).sort({ paymentDate: -1 });

    const totalContributed = contributions.reduce((sum, c) => sum + c.amount, 0);

    res.status(200).json({
      success: true,
      totalContributed,
      count: contributions.length,
      data: contributions
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get member pledges
// @route   GET /api/members/:id/pledges
exports.getMemberPledges = async (req, res) => {
  try {
    const pledges = await Pledge.find({
      memberId: req.params.id,
      deletedAt: null
    }).sort({ pledgeDate: -1 });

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

// @desc    Add member to group
// @route   POST /api/members/:id/groups/:groupId
exports.addMemberToGroup = async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { groupsMemberships: req.params.groupId } },
      { new: true }
    ).populate('groupsMemberships');

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Mwanachama hajafutanwa'
      });
    }

    // Also add to group's members array
    await Group.findByIdAndUpdate(
      req.params.groupId,
      { $addToSet: { members: req.params.id } }
    );

    res.status(200).json({
      success: true,
      message: 'Mwanachama ameongezwa kwenye kikundi',
      data: member
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Remove member from group
// @route   DELETE /api/members/:id/groups/:groupId
exports.removeMemberFromGroup = async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(
      req.params.id,
      { $pull: { groupsMemberships: req.params.groupId } },
      { new: true }
    ).populate('groupsMemberships');

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Mwanachama hajafutanwa'
      });
    }

    // Also remove from group's members array
    await Group.findByIdAndUpdate(
      req.params.groupId,
      { $pull: { members: req.params.id } }
    );

    res.status(200).json({
      success: true,
      message: 'Mwanachama ameondolewa kwenye kikundi',
      data: member
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Add member to committee
// @route   POST /api/members/:id/committees/:committeeId
exports.addMemberToCommittee = async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { committeesMemberships: req.params.committeeId } },
      { new: true }
    ).populate('committeesMemberships');

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Mwanachama hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Mwanachama ameongezwa kwenye kamati',
      data: member
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get member dashboard data
// @route   GET /api/members/:id/dashboard
exports.getMemberDashboard = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id)
      .populate('groupsMemberships')
      .populate('committeesMemberships')
      .populate('user');

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Mwanachama hajafutanwa'
      });
    }

    // Get contributions
    const contributions = await Contribution.find({
      memberId: req.params.id,
      deletedAt: null
    });

    const totalContributed = contributions.reduce((sum, c) => sum + c.amount, 0);

    // Get pledges
    const pledges = await Pledge.find({
      memberId: req.params.id,
      deletedAt: null
    });

    const totalPledged = pledges.reduce((sum, p) => sum + p.amount, 0);
    const pendingPledges = pledges.filter(p => p.status !== 'COMPLETED');

    // Get pending debts
    const pendingDebts = pledges.filter(p => p.status === 'PENDING' || p.status === 'PARTIAL');
    const totalPendingDebt = pendingDebts.reduce((sum, p) => sum + (p.amount - p.amountPaid), 0);

    const dashboardData = {
      member: {
        id: member._id,
        firstName: member.personalInfo.firstName,
        lastName: member.personalInfo.lastName,
        email: member.personalInfo.email,
        phone: member.personalInfo.phone,
        profileImage: member.personalInfo.profileImage,
        maritalStatus: member.familyInfo.maritalStatus,
        spiritualStatus: member.spiritualStatus,
        communityName: member.membershipInfo.communityName,
        membershipStatus: member.membershipInfo.status
      },
      contributions: {
        totalContributed,
        count: contributions.length,
        recentContributions: contributions.slice(0, 5)
      },
      pledges: {
        totalPledged,
        count: pledges.length,
        pendingCount: pendingPledges.length,
        pending: pendingPledges
      },
      debts: {
        hasPendingDebts: totalPendingDebt > 0,
        totalPendingDebt,
        pendingItems: pendingDebts
      },
      groups: member.groupsMemberships,
      committees: member.committeesMemberships
    };

    res.status(200).json({
      success: true,
      data: dashboardData
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
