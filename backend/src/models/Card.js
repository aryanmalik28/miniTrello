const mongoose = require('mongoose');

const CardSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  list: { type: mongoose.Schema.Types.ObjectId, ref: 'List', required: true },
  position: { type: Number, required: true },
  labels: [{ type: String }],
  assignees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  dueDate: { type: Date },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date }
});

CardSchema.index({ list: 1, position: 1 });
CardSchema.index({ title: "text", description: "text", labels: "text", assignees: "text" });

module.exports = mongoose.model('Card', CardSchema);