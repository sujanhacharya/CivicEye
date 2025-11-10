const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String },
  category:    { type: String },
  imageUrl:    { type: String },
  location:    { type: String },
  status:      { type: String, enum: ['Pending', 'Resolved'], default: 'Pending' },
  createdBy:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Issue', issueSchema);
