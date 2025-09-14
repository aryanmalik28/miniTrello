const Board = require('../models/Board');

const authorizeBoard = async (req, res, next) => {
  const boardId = req.params.boardId || req.body.boardId;
  if (!boardId) return res.status(400).json({ error: 'Board ID required' });

  const board = await Board.findById(boardId);
  if (!board) return res.status(404).json({ error: 'Board not found' });

  const isMember = board.members.includes(req.user._id) || board.owner.equals(req.user._id);
  if (!isMember) return res.status(403).json({ error: 'Not authorized' });

  req.board = board;
  next();
};

module.exports = authorizeBoard;