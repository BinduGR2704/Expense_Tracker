// src/components/NavBar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NavBar() {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-600 text-white px-6 py-3 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <Link to="/dashboard" className="text-lg font-semibold">ExpenseTracker</Link>
        {token && (
          <>
            <Link to="/expenses" className="text-sm opacity-90">Expenses</Link>
            <Link to="/budget" className="text-sm opacity-90">Budget</Link>
          </>
        )}
      </div>

      <div>
        {token ? (
          <button onClick={logout} className="bg-white text-indigo-600 px-3 py-1 rounded">Logout</button>
        ) : (
          <>
            <Link to="/login" className="mr-2">Login</Link>
            <Link to="/signup" className="bg-white text-indigo-600 px-3 py-1 rounded">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
