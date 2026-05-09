const express = require('express');
const router = express.Router();
const addressController = require('../controllers/addressController');
const { authenticate, requireRole } = require('../middleware/auth');

router.post('/', authenticate, addressController.create);
router.get('/', authenticate, addressController.getAll);
router.get('/:id', authenticate, addressController.getOne);
router.put('/:id', authenticate, addressController.update);
router.delete('/:id', authenticate, addressController.delete);

module.exports = router;