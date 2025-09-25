const mongoose = require('mongoose');

const bookSchema = mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  editorial: { type: String, required: true },
  year: { type: Number, required: true },
  language: { type: String },
  format: { type: String },
  tags: [String],
  categories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true }],
  featured: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);
