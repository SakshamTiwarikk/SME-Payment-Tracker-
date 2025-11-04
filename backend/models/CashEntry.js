// backend/models/CashEntry.js
const mongoose = require('mongoose');
const cashSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, default: Date.now },
  amount: { type: Number, required: true },
  description: { type: String }
});
module.exports = mongoose.model('CashEntry', cashSchema);
