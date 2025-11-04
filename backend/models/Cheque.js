// backend/models/Cheque.js
const mongoose = require('mongoose');
const chequeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // submitted by user
  chequeNumber: { type: String, required: true },
  bankName: { type: String },
  beneficiary: { type: String },
  date: { type: Date, default: Date.now },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['pending','cashed'], default: 'pending' }
});
module.exports = mongoose.model('Cheque', chequeSchema);
