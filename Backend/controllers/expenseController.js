// controllers/expensesController.js

const Expense = require('../models/Expense');
const Budget = require('../models/budget'); // Ensure filename matches exactly
const mongoose = require('mongoose');

// Add Expense
const addExpense = async (req, res) => {
  try {
    const userId = req.user.id;
    const { title, amount, category, date, notes } = req.body;

    if (!title || amount == null) {
      return res.status(400).json({ message: 'Title and amount are required' });
    }

    const expense = await Expense.create({
      user_id: new mongoose.Types.ObjectId(userId),
      title,
      amount,
      category: category || 'other',
      date: date ? new Date(date) : new Date(),
      notes
    });

    res.json(expense);
  } catch (err) {
    console.error('Add Expense Error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// List Expenses
const listExpenses = async (req, res) => {
  try {
    const userId = req.user.id;
    const { category, from, to, page = 1, limit = 50 } = req.query;

    const filter = { user_id: mongoose.Types.ObjectId(userId) };
    if (category) filter.category = category;
    if (from || to) filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(to);

    const expenses = await Expense.find(filter)
      .sort({ date: -1 })
      .limit(parseInt(limit))
      .skip((page - 1) * limit);

    res.json(expenses);
  } catch (err) {
    console.error('List Expenses Error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update Expense
const updateExpense = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const payload = req.body;

    const expense = await Expense.findOneAndUpdate(
      { _id: id, user_id: mongoose.Types.ObjectId(userId) },
      payload,
      { new: true }
    );

    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.json(expense);
  } catch (err) {
    console.error('Update Expense Error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete Expense
const deleteExpense = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const expense = await Expense.findOneAndDelete({
      _id: id,
      user_id: mongoose.Types.ObjectId(userId)
    });

    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    console.error('Delete Expense Error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Monthly Summary
const monthlySummary = async (req, res) => {
  try {
    const userId = req.user.id;
    const monthQuery = req.query.month; // optional YYYY-MM

    const now = monthQuery ? new Date(`${monthQuery}-01`) : new Date();
    const year = now.getFullYear();
    const month = now.getMonth(); // 0-indexed

    const start = new Date(Date.UTC(year, month, 1));
    const end = new Date(Date.UTC(year, month + 1, 0, 23, 59, 59, 999));

    // Aggregate expenses
    const agg = await Expense.aggregate([
      {
        $match: {
          user_id: mongoose.Types.ObjectId(userId),
          date: { $gte: start, $lte: end }
        }
      },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      { $sort: { total: -1 } }
    ]);

    const totalAmount = agg.reduce((s, a) => s + a.total, 0);
    const totalCount = agg.reduce((s, a) => s + a.count, 0);

    const categoryBreakdown = {};
    agg.forEach(a => (categoryBreakdown[a._id] = a.total));

    // Get budget for month
    const monthStr = `${start.getUTCFullYear()}-${String(start.getUTCMonth() + 1).padStart(2, '0')}`;
    const budget = await Budget.findOne({
      user_id: mongoose.Types.ObjectId(userId),
      month: monthStr
    });

    res.json({
      month: monthStr,
      totalAmount,
      totalCount,
      categoryBreakdown,
      budget: budget ? budget.amount : null
    });
  } catch (err) {
    console.error('Monthly Summary Error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  addExpense,
  listExpenses,
  updateExpense,
  deleteExpense,
  monthlySummary
};
