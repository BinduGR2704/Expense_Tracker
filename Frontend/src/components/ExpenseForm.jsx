// src/components/ExpenseForm.jsx
import React, { useState, useEffect } from 'react';

export default function ExpenseForm({ initial = {}, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: '',
    amount: '',
    category: 'other',
    date: new Date().toISOString().slice(0, 10),
    notes: ''
  });

  useEffect(() => {
    if (initial && Object.keys(initial).length) {
      setForm({
        title: initial.title || '',
        amount: initial.amount || '',
        category: initial.category || 'other',
        date: initial.date ? initial.date.slice(0,10) : new Date().toISOString().slice(0,10),
        notes: initial.notes || ''
      });
    }
  }, [initial]);

  const change = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    const payload = { ...form, amount: Number(form.amount) };
    onSubmit(payload);
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <label className="block text-sm">Title</label>
        <input name="title" value={form.title} onChange={change} className="w-full border p-2 rounded" />
      </div>
      <div>
        <label className="block text-sm">Amount</label>
        <input name="amount" value={form.amount} onChange={change} type="number" className="w-full border p-2 rounded" />
      </div>
      <div>
        <label className="block text-sm">Category</label>
        <select name="category" value={form.category} onChange={change} className="w-full border p-2 rounded">
          <option value="food">Food</option>
          <option value="travel">Travel</option>
          <option value="shopping">Shopping</option>
          <option value="bills">Bills</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label className="block text-sm">Date</label>
        <input name="date" type="date" value={form.date} onChange={change} className="w-full border p-2 rounded" />
      </div>
      <div>
        <label className="block text-sm">Notes</label>
        <textarea name="notes" value={form.notes} onChange={change} className="w-full border p-2 rounded" />
      </div>

      <div className="flex gap-2">
        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">Save</button>
        <button type="button" onClick={onCancel} className="px-4 py-2 border rounded">Cancel</button>
      </div>
    </form>
  );
}
