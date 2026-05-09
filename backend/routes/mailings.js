const express = require('express');
const router = express.Router();
const mailingController = require('../controllers/mailingController');
const { authenticate, requireRole } = require('../middleware/auth');

router.post('/', authenticate, requireRole('student'), mailingController.create);
router.get('/user', authenticate, requireRole('student'), mailingController.getAllByUser);
router.get('/pending', authenticate, requireRole('printshop'), mailingController.getAllPending);
router.get('/:id', authenticate, mailingController.getOne);
router.put('/:id/tracking', authenticate, requireRole('printshop'), mailingController.updateTrackingNumber);

module.exports = router;