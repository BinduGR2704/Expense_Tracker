// src/pages/Budget.jsx
import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { formatCurrency, monthFromDateInput } from '../utils/helpers';

export default function Budget() {
  const [month, setMonth] = useState(new Date().toISOString().slice(0,7));
  const [amount, setAmount] = useState('');
  const [current, setCurrent] = useState(null);
  const [summary, setSummary] = useState(null);

  const fetchCurrent = async () => {
    try {
      const res = await api.get('/budget/current');
      setCurrent(res.data || null);
    } catch (e) {
      console.warn(e);
    }
  };

  const fetchSummary = async (m) => {
    try {
      const res = await api.get(`/summary/monthly?month=${m}`);
      setSummary(res.data);
    } catch (e) {
      console.warn(e);
    }
  };

  useEffect(() => {
    fetchCurrent();
    const m = monthFromDateInput(new Date().toISOString().slice(0,10));
    fetchSummary(m);
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const m = monthFromDateInput(month);
    try {
      await api.post('/budget', { month: m, amount: Number(amount) });
      setAmount('');
      fetchCurrent();
      fetchSummary(m);
    } catch (err) {
      console.error(err);
      alert('Save failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Monthly Budget</h2>

      <form onSubmit={submit} className="space-y-3 mb-4">
        <div>
          <label className="block text-sm">Month</label>
          <input type="month" value={month} onChange={e => setMonth(e.target.value)} className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block text-sm">Amount</label>
          <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="w-full border p-2 rounded" />
        </div>

        <div className="flex gap-2">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded">Save</button>
        </div>
      </form>

      <div className="p-4 bg-gray-50 rounded">
        <div className="text-sm text-gray-600">Current budget</div>
        <div className="text-lg font-bold">{current ? `${current.month} — ${formatCurrency(current.amount)}` : 'Not set'}</div>
      </div>

      {summary && (
        <div className="mt-4 p-4 bg-white rounded shadow">
          <div className="text-sm">Month: {summary.month}</div>
          <div className="text-lg font-bold">{formatCurrency(summary.totalAmount)}</div>
          <div className="mt-2">Budget: {summary.budget ? formatCurrency(summary.budget) : 'Not set'}</div>
          <div>Remaining: {summary.budget ? formatCurrency(summary.budget - summary.totalAmount) : '—'}</div>
          {summary.budget && summary.budget - summary.totalAmount < 0 && (
            <div className="mt-2 text-red-600">You have exceeded your budget!</div>
          )}
        </div>
      )}
    </div>
  );
}
