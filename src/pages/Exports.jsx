// import React, { useState } from "react";
// import api from "../services/api";
// import { format } from "date-fns";

// function Export() {
//   const [range, setRange] = useState({ start: "", end: "" });

//   const downloadCSV = (url) => {
//     api
//       .get(url, { responseType: "blob" })
//       .then((res) => {
//         const blob = new Blob([res.data], { type: "text/csv;charset=utf-8;" });
//         const link = document.createElement("a");
//         link.href = URL.createObjectURL(blob);
//         link.download = url.split("/").pop() + ".csv";
//         link.click();
//       })
//       .catch((err) => console.error("Export error:", err));
//   };

//   const handleRangeExport = () => {
//     if (!range.start || !range.end) {
//       alert("Please select start and end date");
//       return;
//     }
//     downloadCSV(`/export/range?start_date=${range.start}&end_date=${range.end}`);
//   };

//   return (
//     <div className="p-6 bg-gray-700 text-white rounded shadow space-y-4">
//       <h1 className="text-2xl font-bold mb-4">Export Customers</h1>

//       {/* Today */}
//       <button
//         className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
//         onClick={() => downloadCSV("/export/today")}
//       >
//         Export Today Customers
//       </button>

//       {/* Monthly */}
//       <button
//         className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded ml-2"
//         onClick={() => downloadCSV("/export/monthly")}
//       >
//         Export Monthly Customers
//       </button>

//       {/* Range */}
//       <div className="mt-4 space-x-2">
//         <input
//           type="date"
//           value={range.start}
//           onChange={(e) => setRange({ ...range, start: e.target.value })}
//           className="p-2 rounded text-black"
//         />
//         <input
//           type="date"
//           value={range.end}
//           onChange={(e) => setRange({ ...range, end: e.target.value })}
//           className="p-2 rounded text-black"
//         />
//         <button
//           className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded"
//           onClick={handleRangeExport}
//         >
//           Export Range
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Export;





// import React, { useState } from "react";
// import api from "../services/api";

// function Exports() {
//   const [range, setRange] = useState({ start: "", end: "" });

//   // Generic CSV download function
//   const downloadCSV = (url, filename) => {
//     api
//       .get(url, { responseType: "blob" })
//       .then((res) => {
//         const blob = new Blob([res.data], { type: "text/csv;charset=utf-8;" });
//         const link = document.createElement("a");
//         link.href = URL.createObjectURL(blob);
//         link.download = filename;
//         link.click();
//       })
//       .catch((err) => {
//         console.error("Export error:", err);
//         alert("Failed to export. Check console for details.");
//       });
//   };

//   // Export range customers
//   const handleRangeExport = () => {
//     if (!range.start || !range.end) {
//       alert("Please select start and end dates");
//       return;
//     }
//     const filename = `customers_${range.start}_to_${range.end}.csv`;
//     downloadCSV(
//       `/export/range?start_date=${range.start}&end_date=${range.end}`,
//       filename
//     );
//   };

//   // Get formatted date strings
//   const todayStr = new Date().toISOString().split("T")[0];
//   const monthStr = new Date().toISOString().slice(0, 7); // YYYY-MM

//   return (
//     <div className="p-6 bg-gray-700 text-white rounded shadow space-y-4">
//       <h1 className="text-2xl font-bold mb-4">Export Customers</h1>

//       {/* Today Customers */}
//       <button
//         className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
//         onClick={() =>
//           downloadCSV(`/export/today`, `today_customers_${todayStr}.csv`)
//         }
//       >
//         Export Today Customers
//       </button>

//       {/* Monthly Customers */}
//       <button
//         className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded ml-2"
//         onClick={() =>
//           downloadCSV(`/export/monthly`, `monthly_customers_${monthStr}.csv`)
//         }
//       >
//         Export Monthly Customers
//       </button>

//       {/* Range Customers */}
//       <div className="mt-4 flex items-center space-x-2">
//         <input
//           type="date"
//           value={range.start}
//           onChange={(e) => setRange({ ...range, start: e.target.value })}
//           className="p-2 rounded text-black"
//         />
//         <input
//           type="date"
//           value={range.end}
//           onChange={(e) => setRange({ ...range, end: e.target.value })}
//           className="p-2 rounded text-black"
//         />
//         <button
//           className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded"
//           onClick={handleRangeExport}
//         >
//           Export Range
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Exports;




// import React, { useState, useEffect } from "react";
// import api from "../services/api";

// function Exports() {
//   const [range, setRange] = useState({ start: "", end: "" });
//   const [loading, setLoading] = useState(false);
//   const [tokenValid, setTokenValid] = useState(false);

//   // Check if user is logged in (token exists)
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     setTokenValid(!!token);
//   }, []);

//   // Generic CSV download function
//   const downloadCSV = async (url, filename) => {
//     if (!tokenValid) {
//       alert("You must be logged in to export.");
//       return;
//     }

//     try {
//       setLoading(true);
//       const res = await api.get(url, { responseType: "blob" });

//       const blob = new Blob([res.data], { type: "text/csv;charset=utf-8;" });
//       const link = document.createElement("a");
//       link.href = URL.createObjectURL(blob);
//       link.download = filename;
//       link.click();
//     } catch (err) {
//       console.error("Export error:", err);

//       if (err.response) {
//         if (err.response.status === 401) {
//           alert("Unauthorized. Please log in.");
//         } else if (err.response.status === 403) {
//           alert("Forbidden. You don't have permission to export.");
//         } else {
//           alert(err.response.data?.message || "Failed to export.");
//         }
//       } else {
//         alert("Failed to export. Check console for details.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Range export
//   const handleRangeExport = () => {
//     if (!range.start || !range.end) {
//       alert("Please select start and end dates");
//       return;
//     }

//     const filename = `customers_${range.start}_to_${range.end}.csv`;
//     downloadCSV(
//       `/exports/range?start_date=${range.start}&end_date=${range.end}`,
//       filename
//     );
//   };

//   // Date strings
//   const todayStr = new Date().toISOString().split("T")[0];
//   const month = new Date().getMonth() + 1;
//   const monthStr = `${new Date().getFullYear()}-${month.toString().padStart(2, "0")}`;

//   return (
//     <div className="p-6 bg-gray-700 text-white rounded shadow space-y-4">
//       <h1 className="text-2xl font-bold mb-4">Export Customers</h1>

//       {/* Today Customers */}
//       <button
//         className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
//         onClick={() =>
//           downloadCSV(`/exports/today`, `today_customers_${todayStr}.csv`)
//         }
//         disabled={loading || !tokenValid}
//       >
//         {loading ? "Exporting..." : "Export Today Customers"}
//       </button>

//       {/* Monthly Customers */}
//       <button
//         className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded ml-2"
//         onClick={() =>
//           downloadCSV(`/exports/monthly`, `monthly_customers_${monthStr}.csv`)
//         }
//         disabled={loading || !tokenValid}
//       >
//         {loading ? "Exporting..." : "Export Monthly Customers"}
//       </button>

//       {/* Range Customers */}
//       <div className="mt-4 flex items-center space-x-2">
//         <input
//           type="date"
//           value={range.start}
//           onChange={(e) => setRange({ ...range, start: e.target.value })}
//           className="p-2 rounded text-black"
//         />
//         <input
//           type="date"
//           value={range.end}
//           onChange={(e) => setRange({ ...range, end: e.target.value })}
//           className="p-2 rounded text-black"
//         />
//         <button
//           className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded"
//           onClick={handleRangeExport}
//           disabled={loading || !tokenValid}
//         >
//           {loading ? "Exporting..." : "Export Range"}
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Exports;




import React, { useState, useEffect } from "react";
import api from "../services/api";
import { isAdmin, isStaff } from "../utils/auth";

function Exports() {
  const [range, setRange] = useState({ start: "", end: "" });
  const [loading, setLoading] = useState(false);
  const [tokenValid, setTokenValid] = useState(false);

  const admin = isAdmin();   // 👑
  const staff = isStaff();   // 👷

  useEffect(() => {
    const token = localStorage.getItem("token");
    setTokenValid(!!token);
  }, []);

  const downloadCSV = async (url, filename) => {
    if (!admin) {
      alert("Staff users cannot perform export actions.");
      return;
    }

    try {
      setLoading(true);
      const res = await api.get(url, { responseType: "blob" });

      const blob = new Blob([res.data], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      link.click();
    } catch (err) {
      alert("Export failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRangeExport = () => {
    if (!range.start || !range.end) {
      alert("Please select start and end dates");
      return;
    }

    downloadCSV(
      `/exports/range?start_date=${range.start}&end_date=${range.end}`,
      `customers_${range.start}_to_${range.end}.csv`
    );
  };

  const todayStr = new Date().toISOString().split("T")[0];
  const monthStr = new Date().toISOString().slice(0, 7);

  const disabled = loading || !tokenValid || staff;

  return (
    <div className="p-6 bg-gray-700 text-white rounded shadow space-y-4">
      <h1 className="text-2xl font-bold mb-4">Export Customers</h1>

      {/* TODAY */}
      <button
        disabled={disabled}
        onClick={() =>
          downloadCSV(`/exports/today`, `today_customers_${todayStr}.csv`)
        }
        className={`px-4 py-2 rounded ${
          disabled
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-green-500 hover:bg-green-600"
        }`}
      >
        Export Today Customers
      </button>

      {/* MONTH */}
      <button
        disabled={disabled}
        onClick={() =>
          downloadCSV(`/exports/monthly`, `monthly_customers_${monthStr}.csv`)
        }
        className={`px-4 py-2 rounded ml-2 ${
          disabled
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-500 hover:bg-blue-600"
        }`}
      >
        Export Monthly Customers
      </button>

      {/* RANGE */}
      <div className="mt-4 flex items-center space-x-2">
        <input
          type="date"
          disabled={staff}
          value={range.start}
          onChange={(e) => setRange({ ...range, start: e.target.value })}
          className="p-2 rounded text-black disabled:bg-gray-300"
        />
        <input
          type="date"
          disabled={staff}
          value={range.end}
          onChange={(e) => setRange({ ...range, end: e.target.value })}
          className="p-2 rounded text-black disabled:bg-gray-300"
        />
        <button
          disabled={disabled}
          onClick={handleRangeExport}
          className={`px-4 py-2 rounded ${
            disabled
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-yellow-500 hover:bg-yellow-600"
          }`}
        >
          Export Range
        </button>
      </div>
    </div>
  );
}

export default Exports;
