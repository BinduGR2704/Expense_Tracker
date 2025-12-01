// src/components/DateRangePicker.jsx
import React from 'react';

export default function DateRangePicker({ from, to, onChange }) {
  return (
    <div className="flex gap-2 items-end">
      <div>
        <label className="text-sm block">From</label>
        <input type="date" value={from || ''} onChange={e => onChange({ from: e.target.value, to })}
          className="border p-2 rounded" />
      </div>
      <div>
        <label className="text-sm block">To</label>
        <input type="date" value={to || ''} onChange={e => onChange({ from, to: e.target.value })}
          className="border p-2 rounded" />
      </div>
    </div>
  );
}
