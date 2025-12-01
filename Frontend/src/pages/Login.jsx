// src/pages/Login.jsx
import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  const change = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setErr(null);
    try {
      setLoading(true);
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      setLoading(false);
      nav('/dashboard');
    } catch (e) {
      setLoading(false);
      setErr(e?.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      {err && <div className="text-red-600 mb-2">{err}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input name="email" value={form.email} onChange={change} placeholder="Email" className="w-full border p-2 rounded" />
        <input name="password" value={form.password} onChange={change} type="password" placeholder="Password" className="w-full border p-2 rounded" />
        <button className="w-full bg-indigo-600 text-white py-2 rounded">{loading ? 'Logging...' : 'Login'}</button>
      </form>
      <p className="mt-4 text-sm">Don't have an account? <Link to="/signup" className="text-indigo-600">Sign up</Link></p>
    </div>
  );
}
