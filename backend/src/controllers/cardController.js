

const Card = require('../models/Card');
const List = require('../models/List');
const ActivityLog = require('../models/ActivityLog');
const { getFractionalPosition } = require('../utils/fractionalPosition');

// Create card
exports.createCard = async (req, res) => {
  const { listId, title, description, labels, assignees, dueDate } = req.body;
  if (!listId || !title) {
    return res.status(400).json({ error: 'listId and title are required' });
  }

  try {
    const lastCard = await Card.findOne({ list: listId }).sort({ position: -1 });
    const position = lastCard
      ? getFractionalPosition(lastCard.position, lastCard.position + 1000)
      : 1000;

    const card = new Card({
      title,
      description,
      list: listId,
      position,
      labels: labels || [],
      assignees: assignees || [],
      dueDate,
    });
    await card.save();

    // activity log
    await ActivityLog.create({
      board: req.board?._id, // safe check
      actor: req.user._id,
      action: 'CARD_CREATED',
      payload: { cardId: card._id, listId, title },
    });

    res.status(201).json(card);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.moveCard = async (req, res) => {
  const { boardId, cardId, listId, newPosition, fromListId } = req.body;
  if (!cardId || !listId) {
    return res.status(400).json({ error: 'cardId and listId are required' });
  }

  try {
    const card = await Card.findById(cardId);
    if (!card) return res.status(404).json({ error: 'Card not found' });

    const oldListId = card.list;
    card.list = listId;
    card.position = newPosition;
    await card.save();

    const log = new ActivityLog({
      board: boardId,
      actor: req.user?._id,  
      action: 'CARD_MOVED',
      payload: { cardId, fromListId: oldListId, toListId: listId }
    });
    await log.save();

    res.json(card);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Search cards
exports.searchCards = async (req, res) => {
  const { boardId, query } = req.query;
  if (!boardId || !query) return res.json({ cards: [] });

  try {
    const lists = await List.find({ board: boardId });
    const listIds = lists.map((l) => l._id);

    const cards = await Card.find({
      list: { $in: listIds },
      $text: { $search: query },
    })
      .populate('assignees', 'name avatar')
      .sort('position');

    res.json({ cards });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
