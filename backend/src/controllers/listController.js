const List = require('../models/List');
const ActivityLog = require('../models/ActivityLog');

exports.createList = async (req, res) => {
  const { boardId, title } = req.body;
  try {
    const lastList = await List.findOne({ board: boardId }).sort({ position: -1 });
    const position = lastList ? lastList.position + 1000 : 1000;

    const list = new List({ title, board: boardId, position });
    await list.save();

    const log = new ActivityLog({
      board: boardId,
      actor: req.user._id,
      action: 'LIST_CREATED',
      payload: { listTitle: title, listId: list._id }
    });
    await log.save();

    res.status(201).json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.renameList = async (req, res) => {
  const { listId, title } = req.body;
  try {
    const list = await List.findByIdAndUpdate(listId, { title }, { new: true });
    if (!list) return res.status(404).json({ error: 'List not found' });

    const log = new ActivityLog({
      board: list.board,
      actor: req.user._id,
      action: 'LIST_RENAMED',
      payload: { listId, oldTitle: list.title, newTitle: title }
    });
    await log.save();

    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};