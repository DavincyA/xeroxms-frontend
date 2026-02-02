import React, { useEffect, useState } from "react";
import api from "../services/api";
import { isAdmin, isStaff } from "../utils/auth";

function ExportHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const admin = isAdmin();
  const staff = isStaff();

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const res = await api.get("/exportHistory");
      setHistory(res.data);
    } catch {
      alert("Failed to fetch export history");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const downloadFile = async (filename) => {
    if (!admin) return;

    const res = await api.get(`/exports/download/${filename}`, {
      responseType: "blob",
    });

    const blob = new Blob([res.data]);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };

  const deleteHistory = async (id) => {
    if (!admin) return;
    if (!window.confirm("Delete this export history?")) return;

    await api.delete(`/exportHistory/${id}`);
    fetchHistory();
  };

  if (loading) return <p className="text-white">Loading export history...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Export History</h1>

      <div className="overflow-auto">
        <table className="min-w-full bg-gray-700 rounded shadow">
          <thead>
            <tr>
              <th className="px-4 py-2">#</th>
              <th className="px-4 py-2">Type</th>
              <th className="px-4 py-2">Start Date</th>
              <th className="px-4 py-2">End Date</th>
              <th className="px-4 py-2">Filename</th>
              <th className="px-4 py-2">Exported By</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {history.map((h, idx) => {
              const disabled = staff;

              return (
                <tr key={h.id} className="border-t border-gray-600">
                  <td className="px-4 py-2">{idx + 1}</td>
                  <td className="px-4 py-2">{h.type}</td>
                  <td className="px-4 py-2">{h.start_date || "-"}</td>
                  <td className="px-4 py-2">{h.end_date || "-"}</td>
                  <td className="px-4 py-2">{h.filename}</td>
                  <td className="px-4 py-2">{h.exported_by}</td>

                  <td className="px-4 py-2 flex space-x-2">
                    {/* Download */}
                    <button
                      disabled={disabled}
                      onClick={() => downloadFile(h.filename)}
                      className={`px-2 py-1 rounded ${
                        disabled
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-blue-500 hover:bg-blue-600"
                      }`}
                    >
                      Download
                    </button>

                    {/* Delete */}
                    <button
                      disabled={!admin}
                      onClick={() => deleteHistory(h.id)}
                      className={`px-2 py-1 rounded ${
                        admin
                          ? "bg-red-500 hover:bg-red-600"
                          : "bg-gray-400 cursor-not-allowed"
                      }`}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ExportHistory;
