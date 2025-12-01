// controllers/budgetController.js
const Budget = require('../models/budget');

const setBudget = async (req, res) => {
  try {
    const userId = req.userId;
    const { month, amount } = req.body;
    if (!month || amount == null) return res.status(400).json({ message: 'Month & amount required' });

    const updated = await Budget.findOneAndUpdate(
      { user_id: userId, month },
      { amount },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getCurrentBudget = async (req, res) => {
  try {
    const userId = req.userId;
    // default month param to current month
    const monthQuery = req.query.month || (() => {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
    })();

    const budget = await Budget.findOne({ user_id: userId, month: monthQuery });
    res.json({ month: monthQuery, budget: budget ? budget.amount : null });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { setBudget, getCurrentBudget };
