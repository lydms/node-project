const mongoose = require('mongoose');
const FurnitureSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ['Armoire','Etagere'], required: true },
  materials: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Material' }],
  keywords: [String],
  description: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Furniture', FurnitureSchema);
