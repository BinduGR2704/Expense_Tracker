// src/pages/Expenses.jsx
import React, { useEffect, useState } from 'react';
import api from '../api/api';
import ExpenseTable from '../components/ExpenseTable';
import DateRangePicker from '../components/DateRangePicker';
import { useNavigate } from 'react-router-dom';

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState({ category: '', from: '', to: '' });
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filter.category) params.category = filter.category;
      if (filter.from) params.from = filter.from;
      if (filter.to) params.to = filter.to;
      const res = await api.get('/expense', { params });
      setExpenses(res.data);
      setLoading(false);
    } catch (e) {
      setLoading(false);
      console.error('fetchExpenses', e);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const onEdit = (exp) => {
    nav(`/expense/edit/${exp._id}`);
  };

  const onDelete = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await api.delete(`/expense/${id}`);
      setExpenses(prev => prev.filter(e => e._id !== id));
    } catch (e) {
      console.error(e);
      alert('Delete failed');
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-8 p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Expenses</h2>
        <button onClick={() => nav('/expense/new')} className="bg-green-600 text-white px-3 py-2 rounded">Add Expense</button>
      </div>

      <div className="mb-4 flex items-end gap-3">
        <select value={filter.category} onChange={e => setFilter({...filter, category: e.target.value})} className="border p-2 rounded">
          <option value="">All categories</option>
          <option value="food">Food</option>
          <option value="travel">Travel</option>
          <option value="shopping">Shopping</option>
          <option value="bills">Bills</option>
          <option value="other">Other</option>
        </select>

        <DateRangePicker from={filter.from} to={filter.to} onChange={({ from, to }) => setFilter(prev => ({ ...prev, from, to }))} />

        <button onClick={fetchExpenses} className="bg-indigo-600 text-white px-3 py-2 rounded">Apply</button>
      </div>

      {loading ? <div>Loading...</div> : <ExpenseTable items={expenses} onEdit={onEdit} onDelete={onDelete} />}
    </div>
  );
}

