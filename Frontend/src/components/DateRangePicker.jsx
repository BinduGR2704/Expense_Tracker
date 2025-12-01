// src/components/DateRangePicker.jsx
import React from 'react';

export default function DateRangePicker({ from = '', to = '', onChange }) {
  const handleFromChange = (e) => {
    onChange({ from: e.target.value, to });
  };

  const handleToChange = (e) => {
    onChange({ from, to: e.target.value });
  };

  return (
    <div className="flex gap-4 items-end">
      <div>
        <label className="text-sm block mb-1">From</label>
        <input
          type="date"
          value={from}
          onChange={handleFromChange}
          className="border p-2 rounded"
        />
      </div>
      <div>
        <label className="text-sm block mb-1">To</label>
        <input
          type="date"
          value={to}
          onChange={handleToChange}
          className="border p-2 rounded"
        />
      </div>
    </div>
  );
}
