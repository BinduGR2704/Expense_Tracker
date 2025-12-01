// models/Budget.js
// models/Budget.js
const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  month: { type: String, required: true }, // Format: "YYYY-MM"
  amount: { type: Number, required: true }
}, { timestamps: true });

// Ensure a user can have only one budget per month
budgetSchema.index({ user_id: 1, month: 1 }, { unique: true });

module.exports = mongoose.model('Budget', budgetSchema);
