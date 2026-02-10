const Committee = require('../models/Committee');
const Member = require('../models/Member');

// @desc    Get all committees
// @route   GET /api/committees
exports.getAllCommittees = async (req, res) => {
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

    const committees = await Committee.find(query)
      .populate('chairperson', 'personalInfo')
      .populate('viceChairperson', 'personalInfo')
      .populate('secretary', 'personalInfo')
      .populate('treasurer', 'personalInfo')
      .populate('members.memberId', 'personalInfo membershipInfo')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: committees.length,
      data: committees
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single committee
// @route   GET /api/committees/:id
exports.getCommittee = async (req, res) => {
  try {
    const committee = await Committee.findById(req.params.id)
      .populate('chairperson', 'personalInfo')
      .populate('viceChairperson', 'personalInfo')
      .populate('secretary', 'personalInfo')
      .populate('treasurer', 'personalInfo')
      .populate('members.memberId', 'personalInfo membershipInfo');

    if (!committee) {
      return res.status(404).json({
        success: false,
        message: 'Kamati hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      data: committee
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new committee
// @route   POST /api/committees
exports.createCommittee = async (req, res) => {
  try {
    const {
      name,
      description,
      type,
      chairperson,
      viceChairperson,
      secretary,
      treasurer,
      communityName,
      meetingSchedule,
      responsibilities
    } = req.body;

    if (!name || !type || !chairperson || !communityName) {
      return res.status(400).json({
        success: false,
        message: 'Jina, aina, mwenyekiti, na jamii ni muhimu'
      });
    }

    const committee = await Committee.create({
      name,
      description,
      type,
      chairperson,
      viceChairperson,
      secretary,
      treasurer,
      communityName,
      meetingSchedule: meetingSchedule || {},
      responsibilities: responsibilities || [],
      members: [{ memberId: chairperson, position: 'CHAIRPERSON' }]
    });

    // Add committee to member memberships
    if (chairperson) {
      await Member.findByIdAndUpdate(
        chairperson,
        { $addToSet: { committeesMemberships: committee._id } }
      );
    }

    await committee.populate('chairperson')
      .populate('viceChairperson')
      .populate('secretary')
      .populate('treasurer')
      .populate('members.memberId');

    res.status(201).json({
      success: true,
      message: 'Kamati imeundwa kwa mafaniko',
      data: committee
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update committee
// @route   PATCH /api/committees/:id
exports.updateCommittee = async (req, res) => {
  try {
    const committee = await Committee.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('chairperson')
     .populate('viceChairperson')
     .populate('secretary')
     .populate('treasurer')
     .populate('members.memberId');

    if (!committee) {
      return res.status(404).json({
        success: false,
        message: 'Kamati hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Kamati imerajieshwa kwa mafaniko',
      data: committee
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Add member to committee
// @route   POST /api/committees/:id/members/:memberId
exports.addMemberToCommittee = async (req, res) => {
  try {
    const { position } = req.body;

    const committee = await Committee.findByIdAndUpdate(
      req.params.id,
      {
        $addToSet: {
          members: {
            memberId: req.params.memberId,
            position: position || 'MEMBER',
            joinDate: new Date()
          }
        }
      },
      { new: true }
    ).populate('members.memberId');

    if (!committee) {
      return res.status(404).json({
        success: false,
        message: 'Kamati hajafutanwa'
      });
    }

    // Add committee to member's memberships
    await Member.findByIdAndUpdate(
      req.params.memberId,
      { $addToSet: { committeesMemberships: req.params.id } }
    );

    res.status(200).json({
      success: true,
      message: 'Mwanachama ameongezwa kwenye kamati',
      data: committee
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Remove member from committee
// @route   DELETE /api/committees/:id/members/:memberId
exports.removeMemberFromCommittee = async (req, res) => {
  try {
    const committee = await Committee.findByIdAndUpdate(
      req.params.id,
      { $pull: { members: { memberId: req.params.memberId } } },
      { new: true }
    ).populate('members.memberId');

    if (!committee) {
      return res.status(404).json({
        success: false,
        message: 'Kamati hajafutanwa'
      });
    }

    // Remove committee from member's memberships
    await Member.findByIdAndUpdate(
      req.params.memberId,
      { $pull: { committeesMemberships: req.params.id } }
    );

    res.status(200).json({
      success: true,
      message: 'Mwanachama ameondolewa kwenye kamati',
      data: committee
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete committee
// @route   DELETE /api/committees/:id
exports.deleteCommittee = async (req, res) => {
  try {
    const committee = await Committee.findByIdAndUpdate(
      req.params.id,
      { deletedAt: Date.now() },
      { new: true }
    );

    if (!committee) {
      return res.status(404).json({
        success: false,
        message: 'Kamati hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Kamati imefutwa kwa mafaniko',
      data: committee
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get committee members list
// @route   GET /api/committees/:id/members
exports.getCommitteeMembers = async (req, res) => {
  try {
    const committee = await Committee.findById(req.params.id)
      .populate('members.memberId', 'personalInfo membershipInfo');

    if (!committee) {
      return res.status(404).json({
        success: false,
        message: 'Kamati hajafutanwa'
      });
    }

    res.status(200).json({
      success: true,
      count: committee.members.length,
      data: committee.members
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get committee details with statistics
// @route   GET /api/committees/:id/details
exports.getCommitteeDetails = async (req, res) => {
  try {
    const committee = await Committee.findById(req.params.id)
      .populate('chairperson', 'personalInfo')
      .populate('viceChairperson', 'personalInfo')
      .populate('secretary', 'personalInfo')
      .populate('treasurer', 'personalInfo')
      .populate('members.memberId', 'personalInfo membershipInfo');

    if (!committee) {
      return res.status(404).json({
        success: false,
        message: 'Kamati hajafutanwa'
      });
    }

    const details = {
      ...committee.toObject(),
      statistics: {
        totalMembers: committee.members.length,
        activeMembers: committee.members.filter(m => 
          m.memberId.membershipInfo?.status === 'ACTIVE'
        ).length,
        inactiveMembers: committee.members.filter(m => 
          m.memberId.membershipInfo?.status === 'INACTIVE'
        ).length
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
