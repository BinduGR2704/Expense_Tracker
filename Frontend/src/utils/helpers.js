// src/utils/helpers.js
export function formatCurrency(n) {
  if (n == null) return '₹0';
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
}

export function monthFromDateInput(dateStr) {
  // dateStr like "2025-12-01" or "2025-12"
  if (!dateStr) {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }
  if (dateStr.length === 7) return dateStr;
  return dateStr.slice(0, 7);
}
