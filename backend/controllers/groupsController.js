const Group = require('../models/Group');
const Member = require('../models/Member');

// @desc    Get all groups
// @route   GET /api/groups
exports.getAllGroups = async (req, res) => {
  try {
    const { type, community, status } = req.query;
    let query = { deletedAt: null };

    if (type) {
      query.type = type;
    }

    if (community) {
      query.communityName = community;
    }

    if (status) {
      query.status = status;
    }

    const groups = await Group.find(query)
      .populate('leader', 'personalInfo')
      .populate('assistantLeader', 'personalInfo')
      .populate('secretary', 'personalInfo')
      .populate('members', 'personalInfo membershipInfo')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: groups.length,
      data: groups
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single group
// @route   GET /api/groups/:id
exports.getGroup = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id)
      .populate('leader', 'personalInfo')
      .populate('assistantLeader', 'personalInfo')
      .populate('secretary', 'personalInfo')
      .populate('members', 'personalInfo membershipInfo');

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Kikundi hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      data: group
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new group
// @route   POST /api/groups
exports.createGroup = async (req, res) => {
  try {
    const {
      name,
      description,
      type,
      leader,
      assistantLeader,
      secretary,
      communityName,
      meetingSchedule,
      location
    } = req.body;

    if (!name || !type || !communityName) {
      return res.status(400).json({
        success: false,
        message: 'Jina, aina, na jamii ni muhimu'
      });
    }

    const group = await Group.create({
      name,
      description,
      type,
      leader,
      assistantLeader,
      secretary,
      communityName,
      meetingSchedule: meetingSchedule || {},
      location,
      members: [leader] // Add leader as first member
    });

    // Add group to leader's memberships
    if (leader) {
      await Member.findByIdAndUpdate(
        leader,
        { $addToSet: { groupsMemberships: group._id } }
      );
    }

    await group.populate('leader')
      .populate('assistantLeader')
      .populate('secretary')
      .populate('members');

    res.status(201).json({
      success: true,
      message: 'Kikundi kimeundwa kwa mafaniko',
      data: group
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update group
// @route   PATCH /api/groups/:id
exports.updateGroup = async (req, res) => {
  try {
    const group = await Group.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('leader')
     .populate('assistantLeader')
     .populate('secretary')
     .populate('members');

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Kikundi hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Kikundi kimerajieshwa kwa mafaniko',
      data: group
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Add member to group
// @route   POST /api/groups/:id/members/:memberId
exports.addMemberToGroup = async (req, res) => {
  try {
    const group = await Group.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { members: req.params.memberId } },
      { new: true }
    ).populate('members');

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Kikundi hajafutanwa'
      });
    }

    // Add group to member's memberships
    await Member.findByIdAndUpdate(
      req.params.memberId,
      { $addToSet: { groupsMemberships: req.params.id } }
    );

    res.status(200).json({
      success: true,
      message: 'Mwanachama ameongezwa kwenye kikundi',
      data: group
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Remove member from group
// @route   DELETE /api/groups/:id/members/:memberId
exports.removeMemberFromGroup = async (req, res) => {
  try {
    const group = await Group.findByIdAndUpdate(
      req.params.id,
      { $pull: { members: req.params.memberId } },
      { new: true }
    ).populate('members');

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Kikundi hajafutanwa'
      });
    }

    // Remove group from member's memberships
    await Member.findByIdAndUpdate(
      req.params.memberId,
      { $pull: { groupsMemberships: req.params.id } }
    );

    res.status(200).json({
      success: true,
      message: 'Mwanachama ameondolewa kwenye kikundi',
      data: group
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete group
// @route   DELETE /api/groups/:id
exports.deleteGroup = async (req, res) => {
  try {
    const group = await Group.findByIdAndUpdate(
      req.params.id,
      { deletedAt: Date.now() },
      { new: true }
    );

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Kikundi hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Kikundi kimefutwa kwa mafaniko',
      data: group
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get group details with statistics
// @route   GET /api/groups/:id/details
exports.getGroupDetails = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id)
      .populate('leader', 'personalInfo')
      .populate('assistantLeader', 'personalInfo')
      .populate('secretary', 'personalInfo')
      .populate('members', 'personalInfo membershipInfo');

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Kikundi hajafutanwa'
      });
    }

    const details = {
      ...group.toObject(),
      statistics: {
        totalMembers: group.members.length,
        activeMembers: group.members.filter(m => m.membershipInfo?.status === 'ACTIVE').length,
        inactiveMembers: group.members.filter(m => m.membershipInfo?.status === 'INACTIVE').length
      }
    };

    res.status(200).json({
      success: true,
      data: details
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
