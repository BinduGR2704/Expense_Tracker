// routes/expenses.js
const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const ctrl = require('../controllers/expenseController');

router.post('/', auth, ctrl.addExpense);
router.get('/', auth, ctrl.listExpenses);
router.put('/:id', auth, ctrl.updateExpense);
router.delete('/:id', auth, ctrl.deleteExpense);

module.exports = router;
