const mongoose = require('mongoose');

const ListSchema = new mongoose.Schema({
  title: { type: String, required: true },
  board: { type: mongoose.Schema.Types.ObjectId, ref: 'Board', required: true },
  position: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

ListSchema.index({ board: 1, position: 1 });

module.exports = mongoose.model('List', ListSchema);