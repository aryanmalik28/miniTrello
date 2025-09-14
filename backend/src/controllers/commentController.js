const Comment = require('../models/Comment');
const ActivityLog = require('../models/ActivityLog');

exports.addComment = async (req, res) => {
  const { cardId, text } = req.body;
  try {
    const comment = new Comment({
      card: cardId,
      author: req.user._id,
      text
    });
    await comment.save();

    const log = new ActivityLog({
      board: req.board._id,
      actor: req.user._id,
      action: 'COMMENT_ADDED',
      payload: { cardId, commentId: comment._id, text: text.substring(0, 50) }
    });
    await log.save();

    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ card: req.params.cardId })
      .populate('author', 'name avatar')
      .sort('createdAt');
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};