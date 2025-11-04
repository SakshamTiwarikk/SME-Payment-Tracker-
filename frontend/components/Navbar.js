// frontend/components/Navbar.js
import Link from "next/link";
import Router from "next/router";

export default function Navbar() {
  // ✅ Function to handle logout
  const logout = () => {
    localStorage.removeItem("token"); // Remove JWT token
    Router.push("/"); // Redirect to login page
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <div className="font-bold">SME Tracker</div>
      <div className="space-x-4">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/cheques">Cheques</Link>
        <Link href="/cash">Cash</Link>
        <button onClick={logout}>Logout</button> {/* ✅ Working Logout */}
      </div>
    </nav>
  );
}
