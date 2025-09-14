const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorizeBoard = require('../middleware/authorizeBoard');
const { createBoard, getBoard,getAllBoards } = require('../controllers/boardController');

router.post('/new', auth, createBoard);
router.get('/', auth, getAllBoards);
router.get('/:boardId', auth, authorizeBoard, getBoard);

module.exports = router;