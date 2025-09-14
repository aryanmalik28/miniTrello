const mongoose = require('mongoose');

const ActivityLogSchema = new mongoose.Schema({
  board: { type: mongoose.Schema.Types.ObjectId, ref: 'Board', required: true },
  actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  action: {
    type: String,
    enum: [
      'CARD_CREATED', 'CARD_MOVED', 'CARD_EDITED',
      'COMMENT_ADDED', 'LIST_CREATED', 'LIST_RENAMED'
    ],
    required: true
  },
  payload: { type: Object },
  createdAt: { type: Date, default: Date.now }
});

ActivityLogSchema.index({ board: 1, createdAt: -1 });

module.exports = mongoose.model('ActivityLog', ActivityLogSchema);