import { useEffect, useState } from "react";
import api from "../services/api";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function Charts() {
  const [visitsData, setVisitsData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [customerTypeData, setCustomerTypeData] = useState([]);
  const [loading, setLoading] = useState(true);

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28EFF"];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [visitsRes, categoryRes, customerTypeRes] = await Promise.all([
          api.get("/visits/stats"),
          api.get("/visits/category-stats"),
          api.get("/visits/customer-type-stats"),
        ]);
        setVisitsData(visitsRes.data);
        setCategoryData(categoryRes.data);
        setCustomerTypeData(customerTypeRes.data);
      } catch (err) {
        console.error("Failed to fetch chart data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p className="text-white">Loading charts...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-white">Dashboard Charts</h1>

      {/* Visits Per Day */}
      <div className="mb-8 bg-gray-700 p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4 text-white">Visits Per Day</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={visitsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="visit_date" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip />
            <Legend />
            <Bar dataKey="visit_count" fill="#00C49F" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Visits By Category */}
      <div className="mb-8 bg-gray-700 p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4 text-white">Visits By Category</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="visit_count"
              nameKey="category_name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Regular vs New Customer Visits */}
      <div className="bg-gray-700 p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4 text-white">Regular vs New Customer Visits</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={customerTypeData}
              dataKey="visit_count"
              nameKey="customer_type"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {customerTypeData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Charts;
