// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const expenseRoutes = require('./routes/expense');
const budgetRoutes = require('./routes/budget');

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use('/auth', authRoutes);
app.use('/expense', expenseRoutes);
app.use('/budget', budgetRoutes);

// monthly summary endpoint (could be in budget route)
app.get('/summary/monthly', require('./middlewares/authMiddleware'), require('./controllers/expensesController').monthlySummary);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
