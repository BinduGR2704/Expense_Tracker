// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const expenseRoutes = require('./routes/expense');
const budgetRoutes = require('./routes/budget');

const { monthlySummary } = require('./controllers/expenseController');
const authMiddleware = require('./middlewares/authMiddleware');

const app = express();
app.use(cors());

// Parse JSON only for routes that have a body
app.use((req, res, next) => {
  if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
    express.json()(req, res, next);
  } else {
    next();
  }
});

connectDB();

// Routes
app.use('/auth', authRoutes);
app.use('/expense', expenseRoutes);
app.use('/budget', budgetRoutes);

// Monthly summary route
app.get('/summary/monthly', authMiddleware, monthlySummary);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
