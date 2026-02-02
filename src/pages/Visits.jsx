import { useEffect, useState } from "react";
import api from "../services/api";

function Visits() {
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchDate, setSearchDate] = useState("");

  // ==================== Fetch Visits ====================
  const fetchVisits = async () => {
    try {
      const res = await api.get("/visits"); // GET /visits returns aggregated visits
      setVisits(res.data);
    } catch (err) {
      console.error("FETCH VISITS ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVisits();
  }, []);

  // ==================== Filtered Visits ====================
  const filteredVisits = visits.filter((v) => {
    // Format last visit date as YYYY-MM-DD
    const visitDate = v.last_visit_date?.split("T")[0];

    // Filter by name, phone, and date
    return (
      (v.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.phone.includes(searchQuery)) &&
      (!searchDate || visitDate === searchDate)
    );
  });

  // ==================== Render ====================
  if (loading) return <p className="text-white">Loading visits...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Customer Visits</h1>

      {/* ==================== Search Bar ==================== */}
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Search by name or phone"
          className="p-2 rounded text-black"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <input
          type="date"
          className="p-2 rounded text-black"
          value={searchDate}
          onChange={(e) => setSearchDate(e.target.value)}
        />
      </div>

      {/* ==================== Visits Table ==================== */}
      <div className="overflow-auto">
        <table className="min-w-full bg-gray-700 rounded shadow">
          <thead>
            <tr>
              <th className="px-4 py-2">Customer</th>
              <th className="px-4 py-2">Phone</th>
              <th className="px-4 py-2">Last Visit</th>
              <th className="px-4 py-2">Total Visits</th>
              <th className="px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredVisits.length > 0 ? (
              filteredVisits.map((v) => (
                <tr key={v.customer_id} className="border-t border-gray-600">
                  <td className="px-4 py-2">{v.customer_name}</td>
                  <td className="px-4 py-2">{v.phone}</td>
                  <td className="px-4 py-2">{v.last_visit_date?.split("T")[0]}</td>
                  <td className="px-4 py-2">{v.total_visits}</td>
                  <td
                    className={`px-4 py-2 font-semibold ${
                      v.status === "Regular" ? "text-green-400" : "text-yellow-400"
                    }`}
                  >
                    {v.status}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center p-4 text-white">
                  No visits found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Visits;
