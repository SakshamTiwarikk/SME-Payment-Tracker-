// frontend/pages/dashboard.js
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Router from "next/router";

export default function Dashboard() {
  const [summary, setSummary] = useState({});
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

  // ✅ Fetch total cheques for dashboard
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      Router.push("/");
      return;
    }

    axios
      .get(`${API_BASE}/cheques`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setSummary({ totalCheques: res.data.length });
      })
      .catch((err) => console.error(err));
  }, []);

  // ✅ AI Analysis Feature (Button Click)
  const analyzePayments = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const cheques = await axios.get(`${API_BASE}/cheques`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const cash = await axios.get(`${API_BASE}/cash`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const res = await axios.post(
        `${API_BASE}/gpt/analyze`,
        {
          data: JSON.stringify({
            cheques: cheques.data,
            cashEntries: cash.data,
          }),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setAnalysis(res.data.analysis);
    } catch (err) {
      console.error(err);
      setAnalysis("❌ Error analyzing data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

        {/* 📊 Summary Card */}
        <div className="bg-white p-4 shadow rounded w-64">
          <p className="text-gray-700">Total Cheques</p>
          <p className="text-2xl font-bold text-indigo-600">
            {summary.totalCheques}
          </p>
        </div>

        {/* 🤖 AI Button */}
        <button
          onClick={analyzePayments}
          className="mt-6 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          {loading ? "Analyzing..." : "Analyze Payments with AI"}
        </button>

        {/* 📌 Display AI Result */}
        {analysis && (
          <div className="mt-4 p-4 bg-gray-100 border rounded">
            <h2 className="font-bold text-lg mb-2">AI Analysis Result:</h2>
            <p className="text-gray-700 whitespace-pre-line">{analysis}</p>
          </div>
        )}
      </div>
    </div>
  );
}
