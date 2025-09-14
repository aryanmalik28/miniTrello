const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorizeBoard = require('../middleware/authorizeBoard');
const { createCard, moveCard, searchCards } = require('../controllers/cardController');

router.post('/', auth, authorizeBoard, createCard);
router.patch('/move', auth, authorizeBoard, moveCard);
router.get('/search', auth, authorizeBoard, searchCards);

module.exports = router;