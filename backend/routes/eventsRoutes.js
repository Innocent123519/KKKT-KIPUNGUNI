const express = require('express');
const router = express.Router();
const {
  getAllGroups,
  getGroup,
  createGroup,
  updateGroup,
  addMemberToGroup,
  removeMemberFromGroup,
  deleteGroup,
  getGroupDetails
} = require('../controllers/groupsController');
const {
  getAllCommittees,
  getCommittee,
  createCommittee,
  updateCommittee,
  addMemberToCommittee,
  removeMemberFromCommittee,
  deleteCommittee,
  getCommitteeMembers,
  getCommitteeDetails
} = require('../controllers/committeesController');

// Groups routes
router.get('/groups', getAllGroups);
router.post('/groups', createGroup);
router.get('/groups/:id', getGroup);
router.get('/groups/:id/details', getGroupDetails);
router.patch('/groups/:id', updateGroup);
router.post('/groups/:id/members/:memberId', addMemberToGroup);
router.delete('/groups/:id/members/:memberId', removeMemberFromGroup);
router.delete('/groups/:id', deleteGroup);

// Committees routes
router.get('/committees', getAllCommittees);
router.post('/committees', createCommittee);
router.get('/committees/:id', getCommittee);
router.get('/committees/:id/members', getCommitteeMembers);
router.get('/committees/:id/details', getCommitteeDetails);
router.patch('/committees/:id', updateCommittee);
router.post('/committees/:id/members/:memberId', addMemberToCommittee);
router.delete('/committees/:id/members/:memberId', removeMemberFromCommittee);
router.delete('/committees/:id', deleteCommittee);

module.exports = router;
