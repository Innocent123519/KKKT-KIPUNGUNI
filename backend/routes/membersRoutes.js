const express = require('express');
const router = express.Router();
const {
  getAllMembers,
  getMember,
  createMember,
  updateMember,
  deleteMember,
  updateMemberStatus,
  getMemberContributionHistory,
  getMemberPledges,
  addMemberToGroup,
  removeMemberFromGroup,
  addMemberToCommittee,
  getMemberDashboard
} = require('../controllers/membersController');

// Main routes
router.get('/', getAllMembers);
router.post('/', createMember);
router.get('/:id', getMember);
router.patch('/:id', updateMember);
router.delete('/:id', deleteMember);

// Member status
router.patch('/:id/status', updateMemberStatus);

// Member dashboard
router.get('/:id/dashboard', getMemberDashboard);

// Contribution history
router.get('/:id/contributions', getMemberContributionHistory);

// Pledges
router.get('/:id/pledges', getMemberPledges);

// Groups management
router.post('/:id/groups/:groupId', addMemberToGroup);
router.delete('/:id/groups/:groupId', removeMemberFromGroup);

// Committees management
router.post('/:id/committees/:committeeId', addMemberToCommittee);

module.exports = router;
