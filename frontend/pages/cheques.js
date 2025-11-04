import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import DataTable from "../components/DataTable";
import axios from "axios";

export default function ChequesPage() {
  const [cheques, setCheques] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    chequeNumber: "",
    bankName: "",
    beneficiary: "",
    date: "",
    amount: 0,
  });

  // ✅ Backend Base URL from .env.local
  const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

  // ✅ Fetch All Cheques
  const fetchCheques = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.get(`${API_BASE}/cheques`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setCheques(data);
    } catch (err) {
      setError("Failed to load cheques");
      console.error(err);
    }
  };

  // ✅ Add New Cheque
  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");

      await axios.post(`${API_BASE}/cheques`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchCheques(); // refresh list
    } catch (err) {
      setError("Failed to add cheque");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCheques();
  }, []);

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">Cheque Tracking</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}

        <form onSubmit={handleAdd} className="mb-6">
          <input
            className="border p-2 mr-2 rounded"
            placeholder="Cheque No"
            value={form.chequeNumber}
            onChange={(e) => setForm({ ...form, chequeNumber: e.target.value })}
            required
          />
          <input
            className="border p-2 mr-2 rounded"
            placeholder="Bank Name"
            value={form.bankName}
            onChange={(e) => setForm({ ...form, bankName: e.target.value })}
          />
          <input
            className="border p-2 mr-2 rounded"
            placeholder="Beneficiary"
            value={form.beneficiary}
            onChange={(e) => setForm({ ...form, beneficiary: e.target.value })}
          />
          <input
            className="border p-2 mr-2 rounded"
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <input
            className="border p-2 mr-2 rounded"
            placeholder="Amount"
            type="number"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Add Cheque
          </button>
        </form>

        <DataTable
          columns={[
            "chequeNumber",
            "bankName",
            "beneficiary",
            "date",
            "amount",
            "status",
          ]}
          data={cheques}
        />
      </div>
    </div>
  );
}
