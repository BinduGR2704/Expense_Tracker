// src/pages/AddEditExpense.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ExpenseForm from '../components/ExpenseForm';
import api from '../api/api';

export default function AddEditExpense() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [initial, setInitial] = useState({});
  const nav = useNavigate();

  useEffect(() => {
    if (isEdit) {
      api.get(`/expense`, { params: { id } })
        .then(res => {
          // backend GET /expense returns list; find by id if necessary
          const found = res.data.find(e => e._id === id) || res.data;
          setInitial(found);
        })
        .catch(err => {
          console.error(err);
        });
    }
  }, [id]);

  const submit = async (payload) => {
    try {
      if (isEdit) {
        await api.put(`/expense/${id}`, payload);
      } else {
        await api.post('/expense', payload);
      }
      nav('/expenses');
    } catch (err) {
      console.error(err);
      alert('Save failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">{isEdit ? 'Edit Expense' : 'Add Expense'}</h2>
      <ExpenseForm initial={initial} onSubmit={submit} onCancel={() => nav('/expenses')} />
    </div>
  );
}
