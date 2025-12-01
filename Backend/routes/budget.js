// routes/budget.js
const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const ctrl = require('../controllers/budgetController');

router.post('/', auth, ctrl.setBudget);           // create/update
router.get('/current', auth, ctrl.getCurrentBudget);

module.exports = router;
