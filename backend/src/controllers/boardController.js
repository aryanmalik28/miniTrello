const Board = require('../models/Board');
const List = require('../models/List');
const Card = require('../models/Card'); // <-- Add this
const ActivityLog = require('../models/ActivityLog');

exports.createBoard = async (req, res) => {
  const { title, workspaceId, visibility = 'private' } = req.body;
  try {
    const board = new Board({
      title,
      workspace: workspaceId || null,
      owner: req.user._id,
      members: [req.user._id],
      visibility
    });
    await board.save();

    // Default lists
    const lists = [
      { title: 'Backlog', position: 1000 },
      { title: 'In Progress', position: 2000 },
      { title: 'Done', position: 3000 }
    ];
    await List.insertMany(lists.map(l => ({ ...l, board: board._id })));

    const log = new ActivityLog({
      board: board._id,
      actor: req.user._id,
      action: 'LIST_CREATED',
      payload: { listTitle: 'Backlog' }
    });
    await log.save();

    res.status(201).json(board); 
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBoard = async (req, res) => {
  try {
    const board = await Board.findById(req.params.boardId)
      .populate('members', 'name avatar')
      .populate('owner', 'name avatar');

    const lists = await List.find({ board: req.params.boardId })
      .sort('position'); 

    const cards = await Card.find({ list: { $in: lists.map(l => l._id) } })
      .populate('assignees', 'name avatar')
      .sort('position');

    const cardsByList = {};
    lists.forEach(list => {
      cardsByList[list._id] = cards.filter(c => c.list.equals(list._id));
    });

    res.json({ board, lists, cardsByList });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getAllBoards = async (req, res) => {
  try {
    const boards = await Board.find({ members: req.user._id });
    res.json(boards);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
