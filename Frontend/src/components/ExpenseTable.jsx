// src/components/ExpenseTable.jsx
import React from 'react';

export default function ExpenseTable({ items = [], onEdit, onDelete }) {
  return (
    <div className="bg-white rounded shadow">
      <table className="w-full text-left">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-3">Title</th>
            <th className="p-3">Category</th>
            <th className="p-3">Date</th>
            <th className="p-3">Amount</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr><td colSpan="5" className="p-4">No expenses</td></tr>
          )}
          {items.map(it => (
            <tr key={it._id} className="border-t">
              <td className="p-3">{it.title}</td>
              <td className="p-3">{it.category}</td>
              <td className="p-3">{new Date(it.date).toLocaleDateString()}</td>
              <td className="p-3">₹{it.amount}</td>
              <td className="p-3">
                <button onClick={() => onEdit(it)} className="text-indigo-600 mr-3">Edit</button>
                <button onClick={() => onDelete(it._id)} className="text-red-600">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
