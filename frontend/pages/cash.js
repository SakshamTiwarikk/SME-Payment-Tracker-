import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import DataTable from '../components/DataTable';
import axios from 'axios';
import Router from 'next/router';

export default function CashPage() {
  const [cashEntries, setCashEntries] = useState([]);
  const [form, setForm] = useState({ amount: 0, description: '', date: '' });

  const API_BASE = process.env.NEXT_PUBLIC_API_BASE; // ✅ http://localhost:5000/api

  const fetchCash = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return Router.push('/');

      const { data } = await axios.get(`${API_BASE}/cash`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCashEntries(data);
    } catch (err) {
      console.error('Error fetching cash:', err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_BASE}/cash`, form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchCash();
    } catch (err) {
      console.error('Error adding cash:', err);
    }
  };

  useEffect(() => {
    fetchCash();
  }, []);

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">Cash Ledger</h2>
        <form onSubmit={handleAdd} className="mb-6">
          <input
            className="border p-2 mr-2 rounded"
            placeholder="Amount"
            type="number"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
          <input
            className="border p-2 mr-2 rounded"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            className="border p-2 mr-2 rounded"
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
            Add Cash
          </button>
        </form>

        <DataTable
          columns={['date', 'amount', 'description']}
          data={cashEntries}
        />
      </div>
    </div>
  );
}
