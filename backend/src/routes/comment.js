const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorizeBoard = require('../middleware/authorizeBoard');
const { addComment, getComments } = require('../controllers/commentController');

router.post('/', auth, authorizeBoard, addComment);
router.get('/:cardId', auth, authorizeBoard, getComments);

module.exports = router;