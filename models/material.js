const mongoose = require('mongoose');
const MaterialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String },
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
  keywords: [String],
  description: String
}, { timestamps: true });
module.exports = mongoose.model('Material', MaterialSchema);
