const express = require('express');
const router = express.Router();
const controller = require('../controllers/transactionsController');

// GET /transactions?type=credit&min=100&max=1000&limit=20&offset=0
router.get('/', controller.getTransactions);

module.exports = router;
