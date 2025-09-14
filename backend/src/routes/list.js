const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorizeBoard = require('../middleware/authorizeBoard');
const { createList, renameList } = require('../controllers/listController');

router.post('/', auth, authorizeBoard, createList);
router.patch('/rename', auth, authorizeBoard, renameList);

module.exports = router;