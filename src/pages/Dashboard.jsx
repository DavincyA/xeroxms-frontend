import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    activeUsers: 0,
    activeCategories: 0,
    exports: 0,
  });

  const [recentCustomers, setRecentCustomers] = useState([]);

  useEffect(() => {
    fetchStats();
    fetchRecentCustomers();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get("/dashboard/stats");
      setStats(res.data);
    } catch (err) {
      console.error("Stats error:", err);
    }
  };

  const fetchRecentCustomers = async () => {
    try {
      const res = await api.get("/dashboard/recent-customers");
      setRecentCustomers(res.data);
    } catch (err) {
      console.error("Recent customers error:", err);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Customers" value={stats.totalCustomers} color="text-green-400" />
        <Card title="Active Users" value={stats.activeUsers} color="text-blue-400" />
        <Card title="Active Categories" value={stats.activeCategories} color="text-yellow-400" />
        <Card title="Exports" value={stats.exports} color="text-purple-400" />
      </div>

      {/* ================= RECENT CUSTOMERS ================= */}
      <div className="bg-gray-800 p-6 rounded shadow mt-10">
        <h2 className="text-xl font-bold mb-4">Recent Customers</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-600">
                <th className="py-2">Name</th>
                <th className="py-2">Phone</th>
                <th className="py-2">Email</th>
                <th className="py-2">Category</th>
              </tr>
            </thead>
            <tbody>
              {recentCustomers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-gray-400">
                    No recent customers
                  </td>
                </tr>
              ) : (
                recentCustomers.map((c, i) => (
                  <tr key={i} className="border-b border-gray-700">
                    <td className="py-2">{c.name}</td>
                    <td className="py-2">{c.phone}</td>
                    <td className="py-2">{c.email || "-"}</td>
                    <td className="py-2">{c.category || "-"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

const Card = ({ title, value, color }) => (
  <div className="bg-gray-700 p-6 rounded shadow">
    <h3 className="text-lg mb-2">{title}</h3>
    <p className={`text-3xl font-bold ${color}`}>{value}</p>
  </div>
);

export default Dashboard;
