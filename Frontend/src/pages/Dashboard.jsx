// src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { formatCurrency } from '../utils/helpers';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const fetchSummary = async () => {
    try {
      setLoading(true);
      // get current month
      const d = new Date();
      const month = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
      const res = await api.get(`/summary/monthly?month=${month}`);
      setSummary(res.data);
      setLoading(false);
    } catch (e) {
      setLoading(false);
      console.error(e);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const remaining = () => {
    if (!summary) return 0;
    if (!summary.budget) return null;
    return summary.budget - summary.totalAmount;
  };

  return (
    <div className="max-w-4xl mx-auto mt-8 p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div>
          <button onClick={() => nav('/expense/new')} className="bg-green-600 text-white px-4 py-2 rounded">Add Expense</button>
        </div>
      </div>

      {loading && <div>Loading...</div>}

      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-white rounded shadow">
            <div className="text-sm text-gray-500">Total spent (this month)</div>
            <div className="text-2xl font-bold">{formatCurrency(summary.totalAmount)}</div>
            <div className="text-sm text-gray-500 mt-1">{summary.totalCount} expenses</div>
          </div>

          <div className="p-4 bg-white rounded shadow">
            <div className="text-sm text-gray-500">Budget</div>
            <div className="text-2xl font-bold">{summary.budget ? formatCurrency(summary.budget) : 'Not set'}</div>
          </div>

          <div className="p-4 bg-white rounded shadow">
            <div className="text-sm text-gray-500">Remaining</div>
            <div className="text-2xl font-bold">
              {summary.budget ? formatCurrency(remaining()) : '—'}
            </div>
            {summary.budget && remaining() < 0 && (
              <div className="mt-2 text-sm text-red-600">You have exceeded your budget!</div>
            )}
          </div>
        </div>
      )}

      {!summary && !loading && <div className="mt-4">No summary available</div>}
    </div>
  );
}
