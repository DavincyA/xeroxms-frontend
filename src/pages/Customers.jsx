// import { useEffect, useState } from "react";
// import api from "../services/api";
// import { isAdmin, isStaff } from "../utils/auth";

// function Customers() {
//   const [customers, setCustomers] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);

//   const [formData, setFormData] = useState({
//     id: null,
//     name: "",
//     phone: "",
//     email: "",
//     category_id: "",
//   });

//   // ==================== Validators ====================
//   const isValidPhone = (phone) => /^[6-9]\d{9}$/.test(phone);
//   const isValidEmail = (email) =>
//     /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

//   // ==================== Fetch Customers ====================
//   const fetchCustomers = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/customers", {
//         params: search ? { search } : {},
//       });

//       setCustomers(
//         res.data.map((c) => ({
//           ...c,
//           email: c.email || "-",
//           category_name: c.category_name || "None",
//         }))
//       );
//     } catch (err) {
//       console.error("FETCH CUSTOMERS ERROR:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ==================== Fetch Categories ====================
//   const fetchCategories = async () => {
//     try {
//       const res = await api.get("/categories");

//       const activeCategories = res.data.filter((c) => {
//         if ("is_active" in c) return Number(c.is_active) === 1;
//         if ("active" in c) return Number(c.active) === 1;
//         return true;
//       });

//       setCategories([{ id: "none", name: "None" }, ...activeCategories]);
//     } catch (err) {
//       console.error("FETCH CATEGORIES ERROR:", err);
//       setCategories([{ id: "none", name: "None" }]);
//     }
//   };

//   // ==================== Effects ====================
//   useEffect(() => {
//     fetchCategories();
//     fetchCustomers();
//   }, []);

//   // 🔥 Auto-search with debounce
//   useEffect(() => {
//     const delay = setTimeout(() => {
//       fetchCustomers();
//     }, 500);

//     return () => clearTimeout(delay);
//   }, [search]);

//   // ==================== Submit ====================
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.name || !formData.phone) {
//       alert("Name and Phone are required!");
//       return;
//     }

//     if (!isValidPhone(formData.phone)) {
//       alert("Phone must be a valid 10-digit Indian number!");
//       return;
//     }

//     if (formData.email && !isValidEmail(formData.email)) {
//       alert("Please enter a valid email address!");
//       return;
//     }

//     try {
//       const payload = {
//         name: formData.name,
//         phone: formData.phone,
//         email: formData.email || null,
//         category_id:
//           formData.category_id === "none" || formData.category_id === ""
//             ? null
//             : formData.category_id,
//       };

//       if (formData.id) {
//         await api.put(`/customers/${formData.id}`, payload);
//         alert("Customer updated successfully!");
//       } else {
//         await api.post("/customers", payload);
//         alert("Customer added successfully!");
//       }

//       setFormData({
//         id: null,
//         name: "",
//         phone: "",
//         email: "",
//         category_id: "",
//       });

//       fetchCustomers();
//     } catch (err) {
//       console.error("SAVE CUSTOMER ERROR:", err.response || err);
//       alert(err.response?.data?.message || "Failed to save customer!");
//     }
//   };

//   // ==================== Edit ====================
//   const handleEdit = (c) => {
//     setFormData({
//       id: c.id,
//       name: c.name,
//       phone: c.phone,
//       email: c.email === "-" ? "" : c.email,
//       category_id: c.category_id ?? "none",
//     });

//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // ==================== Delete ====================
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this customer?"))
//       return;

//     try {
//       await api.delete(`/customers/${id}`);
//       alert("Customer deleted successfully!");
//       fetchCustomers();
//     } catch (err) {
//       console.error("DELETE ERROR:", err);
//       alert("Failed to delete customer!");
//     }
//   };

//   // ==================== Render ====================
//   if (loading) return <p className="text-white">Loading customers...</p>;

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6">Customers</h1>

//       {(isAdmin() || isStaff()) && (
//         <div className="bg-gray-700 p-6 rounded shadow mb-6">
//           <form
//             onSubmit={handleSubmit}
//             className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end"
//           >
//             <input
//               className="p-2 rounded text-black"
//               placeholder="Name *"
//               value={formData.name}
//               onChange={(e) =>
//                 setFormData({ ...formData, name: e.target.value })
//               }
//             />

//             <input
//               className="p-2 rounded text-black"
//               placeholder="Phone *"
//               value={formData.phone}
//               onChange={(e) =>
//                 setFormData({ ...formData, phone: e.target.value })
//               }
//             />

//             <input
//               className="p-2 rounded text-black"
//               placeholder="Email"
//               value={formData.email}
//               onChange={(e) =>
//                 setFormData({ ...formData, email: e.target.value })
//               }
//             />

//             <select
//               className="p-2 rounded text-black"
//               value={formData.category_id}
//               onChange={(e) =>
//                 setFormData({ ...formData, category_id: e.target.value })
//               }
//             >
//               <option value="">Select Category</option>
//               {categories.map((c) => (
//                 <option key={c.id} value={c.id}>
//                   {c.name}
//                 </option>
//               ))}
//             </select>

//             <button
//               type="submit"
//               className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-black font-semibold"
//             >
//               {formData.id ? "Save Changes" : "Add Customer"}
//             </button>
//           </form>
//         </div>
//       )}

//       {/* Search (Auto + Button) */}
//       <div className="flex mb-4 space-x-2">
//         <input
//           type="text"
//           placeholder="Search by name, phone, or email"
//           className="p-2 rounded text-black flex-1"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           onKeyDown={(e) => {
//             if (e.key === "Enter") fetchCustomers();
//           }}
//         />
//         <button
//           className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded text-black font-semibold"
//           onClick={fetchCustomers}
//         >
//           Search
//         </button>
//       </div>

//       {/* Table */}
//       <div className="overflow-auto">
//         <table className="min-w-full bg-gray-700 rounded shadow">
//           <thead>
//             <tr>
//               <th className="px-4 py-2">Name</th>
//               <th className="px-4 py-2">Phone</th>
//               <th className="px-4 py-2">Email</th>
//               <th className="px-4 py-2">Category</th>
//               {(isAdmin() || isStaff()) && (
//                 <th className="px-4 py-2">Actions</th>
//               )}
//             </tr>
//           </thead>
//           <tbody>
//             {customers.map((c) => (
//               <tr key={c.id} className="border-t border-gray-600">
//                 <td className="px-4 py-2">{c.name}</td>
//                 <td className="px-4 py-2">{c.phone}</td>
//                 <td className="px-4 py-2">{c.email}</td>
//                 <td className="px-4 py-2">{c.category_name}</td>
//                 {(isAdmin() || isStaff()) && (
//                   <td className="px-4 py-2 flex space-x-2">
//                     <button
//                       className="bg-yellow-400 px-2 py-1 rounded"
//                       onClick={() => handleEdit(c)}
//                     >
//                       Edit
//                     </button>
//                     {isAdmin() && (
//                       <button
//                         className="bg-red-500 px-2 py-1 rounded"
//                         onClick={() => handleDelete(c.id)}
//                       >
//                         Delete
//                       </button>
//                     )}
//                   </td>
//                 )}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default Customers;





import { useEffect, useState } from "react";
import api from "../services/api";
import { isAdmin, isStaff } from "../utils/auth";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    id: null,
    name: "",
    phone: "",
    email: "",
    category_id: "",
  });

  // 🔹 Search states
  const [searchInput, setSearchInput] = useState("");   // live typing
  const [searchApplied, setSearchApplied] = useState(""); // confirmed search

  // ==================== Validators ====================
  const isValidPhone = (phone) => /^[6-9]\d{9}$/.test(phone);
  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // ==================== Fetch Customers ====================
  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/customers", {
        params: searchApplied ? { search: searchApplied } : {},
      });

      setCustomers(
        res.data.map((c) => ({
          ...c,
          email: c.email || "-",
          category_name: c.category_name || "None",
        }))
      );
    } catch (err) {
      console.error("FETCH CUSTOMERS ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  // ==================== Fetch Categories ====================
  const fetchCategories = async () => {
    try {
      const res = await api.get("/categories");

      const activeCategories = res.data.filter((c) => {
        if ("is_active" in c) return Number(c.is_active) === 1;
        if ("active" in c) return Number(c.active) === 1;
        return true;
      });

      setCategories([{ id: "none", name: "None" }, ...activeCategories]);
    } catch (err) {
      console.error("FETCH CATEGORIES ERROR:", err);
      setCategories([{ id: "none", name: "None" }]);
    }
  };

  // ==================== Effects ====================
  useEffect(() => {
    fetchCategories();
    fetchCustomers();
  }, []);

  // ==================== Submit ====================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone) {
      alert("Name and Phone are required!");
      return;
    }

    if (!isValidPhone(formData.phone)) {
      alert("Phone must be a valid 10-digit Indian number!");
      return;
    }

    if (formData.email && !isValidEmail(formData.email)) {
      alert("Please enter a valid email address!");
      return;
    }

    try {
      const payload = {
        name: formData.name,
        phone: formData.phone,
        email: formData.email || null,
        category_id:
          formData.category_id === "none" || formData.category_id === ""
            ? null
            : formData.category_id,
      };

      if (formData.id) {
        await api.put(`/customers/${formData.id}`, payload);
        alert("Customer updated successfully!");
      } else {
        await api.post("/customers", payload);
        alert("Customer added successfully!");
      }

      setFormData({
        id: null,
        name: "",
        phone: "",
        email: "",
        category_id: "",
      });

      fetchCustomers();
    } catch (err) {
      console.error("SAVE CUSTOMER ERROR:", err.response || err);
      alert(err.response?.data?.message || "Failed to save customer!");
    }
  };

  // ==================== Edit ====================
  const handleEdit = (c) => {
    setFormData({
      id: c.id,
      name: c.name,
      phone: c.phone,
      email: c.email === "-" ? "" : c.email,
      category_id: c.category_id ?? "none",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ==================== Delete ====================
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this customer?"))
      return;

    try {
      await api.delete(`/customers/${id}`);
      alert("Customer deleted successfully!");
      fetchCustomers();
    } catch (err) {
      console.error("DELETE ERROR:", err);
      alert("Failed to delete customer!");
    }
  };

  // ==================== Live filtered customers ====================
  const filteredCustomers = searchInput
    ? customers.filter((c) =>
        [c.name, c.phone, c.email]
          .join(" ")
          .toLowerCase()
          .includes(searchInput.toLowerCase())
      )
    : customers;

  // ==================== Render ====================
  if (loading) return <p className="text-white">Loading customers...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Customers</h1>

      {(isAdmin() || isStaff()) && (
        <div className="bg-gray-700 p-6 rounded shadow mb-6">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end"
          >
            <input
              className="p-2 rounded text-black"
              placeholder="Name *"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />

            <input
              className="p-2 rounded text-black"
              placeholder="Phone *"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />

            <input
              className="p-2 rounded text-black"
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />

            <select
              className="p-2 rounded text-black"
              value={formData.category_id}
              onChange={(e) =>
                setFormData({ ...formData, category_id: e.target.value })
              }
            >
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-black font-semibold"
            >
              {formData.id ? "Save Changes" : "Add Customer"}
            </button>
          </form>
        </div>
      )}

      {/* Search (Live + Confirm) */}
      <div className="flex mb-4 space-x-2">
        <input
          type="text"
          placeholder="Search by name, phone, or email"
          className="p-2 rounded text-black flex-1"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)} // live preview
        />

        <button
          className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded text-black font-semibold"
          onClick={() => {
            setSearchApplied(searchInput); // confirm search
            fetchCustomers();
          }}
        >
          Search
        </button>
      </div>

      {/* Table */}
      <div className="overflow-auto">
        <table className="min-w-full bg-gray-700 rounded shadow">
          <thead>
            <tr>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Phone</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Category</th>
              {(isAdmin() || isStaff()) && <th className="px-4 py-2">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((c) => (
              <tr key={c.id} className="border-t border-gray-600">
                <td className="px-4 py-2">{c.name}</td>
                <td className="px-4 py-2">{c.phone}</td>
                <td className="px-4 py-2">{c.email}</td>
                <td className="px-4 py-2">{c.category_name}</td>
                {(isAdmin() || isStaff()) && (
                  <td className="px-4 py-2 flex space-x-2">
                    <button
                      className="bg-yellow-400 px-2 py-1 rounded"
                      onClick={() => handleEdit(c)}
                    >
                      Edit
                    </button>
                    {isAdmin() && (
                      <button
                        className="bg-red-500 px-2 py-1 rounded"
                        onClick={() => handleDelete(c.id)}
                      >
                        Delete
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Customers;
