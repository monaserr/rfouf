const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  author:   { type: String, required: true },
  genre:    { type: String, required: true },
  price:    { type: Number, required: true },
  desc:     { type: String, default: '' },
  imageUrl: { type: String, default: '' },
  color:    { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);
