const express = require('express');
const router = express.Router();
const {
  getAllContributions,
  getContribution,
  createContribution,
  updateContribution,
  deleteContribution,
  getContributionSummary
} = require('../controllers/contributionsController');
const {
  getAllPledges,
  getPledge,
  createPledge,
  updatePledge,
  recordPledgePayment,
  deletePledge,
  getPledgeSummary
} = require('../controllers/pledgesController');

// Contributions (Matoleo) routes
router.get('/contributions', getAllContributions);
router.post('/contributions', createContribution);
router.get('/contributions/:id', getContribution);
router.patch('/contributions/:id', updateContribution);
router.delete('/contributions/:id', deleteContribution);
router.get('/contributions/summary/stats', getContributionSummary);

// Pledges (Ahadi) routes
router.get('/pledges', getAllPledges);
router.post('/pledges', createPledge);
router.get('/pledges/:id', getPledge);
router.patch('/pledges/:id', updatePledge);
router.patch('/pledges/:id/payment', recordPledgePayment);
router.delete('/pledges/:id', deletePledge);
router.get('/pledges/summary/stats', getPledgeSummary);

module.exports = router;
