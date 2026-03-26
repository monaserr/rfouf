const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    bookId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Book' },
    title:   String,
    price:   Number,
    qty:     Number,
  }],
  total:       { type: Number, required: true },
  status:      { type: String, enum: ['pending_payment','processing','shipped','delivered','cancelled'], default: 'pending_payment' },
  payment:     { type: String, default: '' },
  name:        { type: String, default: '' },
  phone:       { type: String, default: '' },
  governorate: { type: String, default: '' },
  address:     { type: String, default: '' },
  contactInfo: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
