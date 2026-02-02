// import { useEffect, useState } from "react";
// import api from "../services/api";

// function Categories() {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [formData, setFormData] = useState({
//     id: null,
//     name: "",
//     is_active: true,
//   });

//   // ==================== Fetch Categories ====================
//   const fetchCategories = async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/categories");
//       setCategories(res.data);
//     } catch (err) {
//       console.error("GET CATEGORIES ERROR:", err);
//       alert("Failed to fetch categories. Check console.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   // ==================== Add / Edit Category ====================
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!formData.name.trim()) {
//       alert("Category name is required!");
//       return;
//     }

//     try {
//       if (formData.id) {
//         // Edit existing category
//         await api.put(`/categories/${formData.id}`, { name: formData.name });
//         alert("Category updated successfully!");
//       } else {
//         // Add new category
//         await api.post("/categories", { name: formData.name });
//         alert("Category added successfully!");
//       }
//       setFormData({ id: null, name: "", is_active: true });
//       fetchCategories();
//     } catch (err) {
//       console.error("CATEGORY SAVE ERROR:", err.response || err);
//       alert(err.response?.data?.message || "Failed to save category!");
//     }
//   };

//   // ==================== Edit Category ====================
//   const handleEdit = (category) => {
//     setFormData({
//       id: category.id,
//       name: category.name,
//       is_active: category.is_active,
//     });
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // ==================== Enable / Disable Category ====================
//   const handleToggleStatus = async (category) => {
//     try {
//       await api.put(`/categories/${category.id}/status`, {
//         is_active: !category.is_active,
//       });
//       fetchCategories();
//     } catch (err) {
//       console.error("CATEGORY TOGGLE ERROR:", err.response || err);
//       alert("Failed to change category status!");
//     }
//   };

//   // ==================== Delete Category ====================
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this category?")) return;
//     try {
//       await api.delete(`/categories/${id}`);
//       fetchCategories();
//       alert("Category deleted successfully!");
//     } catch (err) {
//       console.error("CATEGORY DELETE ERROR:", err.response || err);
//       alert(err.response?.data?.message || "Failed to delete category!");
//     }
//   };

//   // ==================== Render ====================
//   if (loading) return <p className="text-white">Loading categories...</p>;

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6">Categories</h1>

//       {/* ==================== Add/Edit Category Form ==================== */}
//       <div className="bg-gray-700 p-6 rounded shadow mb-4">
//         <form onSubmit={handleSubmit} className="flex space-x-2 items-end">
//           <input
//             type="text"
//             className="p-2 rounded text-black flex-1"
//             placeholder="Category Name"
//             value={formData.name}
//             onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//           />
//           <button
//             type="submit"
//             className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-black font-semibold"
//           >
//             {formData.id ? "Save Changes" : "Add Category"}
//           </button>
//         </form>
//       </div>

//       {/* ==================== Categories Table ==================== */}
//       <div className="overflow-auto">
//         <table className="min-w-full bg-gray-700 rounded shadow">
//           <thead>
//             <tr className="text-left">
//               <th className="px-4 py-2">Name</th>
//               <th className="px-4 py-2">Status</th>
//               <th className="px-4 py-2">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {categories.map((c) => (
//               <tr key={c.id} className="border-t border-gray-600">
//                 <td className="px-4 py-2">{c.name}</td>
//                 <td className="px-4 py-2">
//                   <span
//                     className={`px-2 py-1 rounded font-semibold ${
//                       c.is_active ? "bg-green-400" : "bg-red-400"
//                     }`}
//                   >
//                     {c.is_active ? "Active" : "Disabled"}
//                   </span>
//                 </td>
//                 <td className="px-4 py-2 flex space-x-2">
//                   <button
//                     className="bg-yellow-400 hover:bg-yellow-500 px-2 py-1 rounded text-black"
//                     onClick={() => handleEdit(c)}
//                   >
//                     Edit
//                   </button>
//                   <button
//                     className={`px-2 py-1 rounded text-black ${
//                       c.is_active
//                         ? "bg-red-500 hover:bg-red-600"
//                         : "bg-green-500 hover:bg-green-600"
//                     }`}
//                     onClick={() => handleToggleStatus(c)}
//                   >
//                     {c.is_active ? "Disable" : "Enable"}
//                   </button>
//                   <button
//                     className="bg-gray-500 hover:bg-gray-600 px-2 py-1 rounded text-black"
//                     onClick={() => handleDelete(c.id)}
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default Categories;







// import { useEffect, useState } from "react";
// import { useOutletContext } from "react-router-dom";
// import api from "../services/api";

// function Categories() {
//   // staffViewOnly = true if logged-in user is staff
//   const { staffViewOnly } = useOutletContext();
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [formData, setFormData] = useState({
//     id: null,
//     name: "",
//     is_active: true,
//   });

//   // ==================== Fetch Categories ====================
//   const fetchCategories = async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/categories");
//       setCategories(res.data);
//     } catch (err) {
//       console.error("GET CATEGORIES ERROR:", err);
//       alert("Failed to fetch categories. Check console.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   // ==================== Disabled actions for staff ====================
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (staffViewOnly) return;
//   };

//   const handleEdit = (category) => {
//     if (staffViewOnly) return;
//     setFormData({
//       id: category.id,
//       name: category.name,
//       is_active: category.is_active,
//     });
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleToggleStatus = (category) => {
//     if (staffViewOnly) return;
//   };

//   const handleDelete = (id) => {
//     if (staffViewOnly) return;
//   };

//   // ==================== Render ====================
//   if (loading) return <p className="text-white">Loading categories...</p>;

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6">Categories</h1>

//       {/* ==================== Add/Edit Category Form ==================== */}
//       <div className="bg-gray-700 p-6 rounded shadow mb-4">
//         <form
//           onSubmit={handleSubmit}
//           className="flex space-x-2 items-end"
//         >
//           <input
//             type="text"
//             className={`p-2 rounded text-black flex-1 ${
//               staffViewOnly ? "bg-gray-400 cursor-not-allowed" : ""
//             }`}
//             placeholder="Category Name"
//             value={formData.name}
//             onChange={(e) =>
//               staffViewOnly ? null : setFormData({ ...formData, name: e.target.value })
//             }
//             disabled={staffViewOnly}
//           />
//           <button
//             type="submit"
//             className={`px-4 py-2 rounded text-black font-semibold ${
//               staffViewOnly
//                 ? "bg-gray-500 cursor-not-allowed"
//                 : "bg-green-500 hover:bg-green-600"
//             }`}
//             disabled={staffViewOnly}
//           >
//             {formData.id ? "Save Changes" : "Add Category"}
//           </button>
//         </form>
//       </div>

//       {/* ==================== Categories Table ==================== */}
//       <div className="overflow-auto">
//         <table className="min-w-full bg-gray-700 rounded shadow">
//           <thead>
//             <tr className="text-left">
//               <th className="px-4 py-2">Name</th>
//               <th className="px-4 py-2">Status</th>
//               <th className="px-4 py-2">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {categories.map((c) => (
//               <tr key={c.id} className="border-t border-gray-600">
//                 <td className="px-4 py-2">{c.name}</td>
//                 <td className="px-4 py-2">
//                   <span
//                     className={`px-2 py-1 rounded font-semibold ${
//                       c.is_active ? "bg-green-400" : "bg-red-400"
//                     }`}
//                   >
//                     {c.is_active ? "Active" : "Disabled"}
//                   </span>
//                 </td>
//                 <td className="px-4 py-2 flex space-x-2">
//                   {/* Edit */}
//                   <button
//                     className={`px-2 py-1 rounded text-black ${
//                       staffViewOnly
//                         ? "bg-gray-500 cursor-not-allowed"
//                         : "bg-yellow-400 hover:bg-yellow-500"
//                     }`}
//                     onClick={() => handleEdit(c)}
//                     disabled={staffViewOnly}
//                   >
//                     Edit
//                   </button>

//                   {/* Toggle Status */}
//                   <button
//                     className={`px-2 py-1 rounded text-black ${
//                       staffViewOnly
//                         ? "bg-gray-500 cursor-not-allowed"
//                         : c.is_active
//                         ? "bg-red-500 hover:bg-red-600"
//                         : "bg-green-500 hover:bg-green-600"
//                     }`}
//                     onClick={() => handleToggleStatus(c)}
//                     disabled={staffViewOnly}
//                   >
//                     {c.is_active ? "Disable" : "Enable"}
//                   </button>

//                   {/* Delete */}
//                   <button
//                     className={`px-2 py-1 rounded text-black ${
//                       staffViewOnly
//                         ? "bg-gray-500 cursor-not-allowed"
//                         : "bg-gray-500 hover:bg-gray-600"
//                     }`}
//                     onClick={() => handleDelete(c.id)}
//                     disabled={staffViewOnly}
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default Categories;






import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import api from "../services/api";

function Categories() {
  // staffViewOnly = true when logged-in user is STAFF
  const { staffViewOnly } = useOutletContext();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    id: null,
    name: "",
    is_active: true,
  });

  // ==================== Fetch Categories ====================
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("GET CATEGORIES ERROR:", err);
      alert("Failed to fetch categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // ==================== Add / Update ====================
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (staffViewOnly) return;

    try {
      if (formData.id) {
        await api.put(`/categories/${formData.id}`, {
          name: formData.name,
        });
      } else {
        await api.post("/categories", {
          name: formData.name,
        });
      }

      setFormData({ id: null, name: "", is_active: true });
      fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || "Action failed");
    }
  };

  // ==================== Edit ====================
  const handleEdit = (category) => {
    if (staffViewOnly) return;

    setFormData({
      id: category.id,
      name: category.name,
      is_active: category.is_active,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ==================== Enable / Disable ====================
  const handleToggleStatus = async (category) => {
    if (staffViewOnly) return;

    try {
      await api.put(`/categories/${category.id}/status`, {
        is_active: !category.is_active,
      });
      fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update status");
    }
  };

  // ==================== Delete ====================
  const handleDelete = async (id) => {
    if (staffViewOnly) return;

    if (!window.confirm("Are you sure you want to delete this category?")) return;

    try {
      await api.delete(`/categories/${id}`);
      fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  // ==================== Render ====================
  if (loading) return <p className="text-white">Loading categories...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Categories</h1>

      {/* ==================== Add / Edit Form ==================== */}
      <div className="bg-gray-700 p-6 rounded shadow mb-4">
        <form onSubmit={handleSubmit} className="flex space-x-2 items-end">
          <input
            type="text"
            className={`p-2 rounded text-black flex-1 ${
              staffViewOnly ? "bg-gray-400 cursor-not-allowed" : ""
            }`}
            placeholder="Category Name"
            value={formData.name}
            onChange={(e) =>
              !staffViewOnly &&
              setFormData({ ...formData, name: e.target.value })
            }
            disabled={staffViewOnly}
            required
          />

          <button
            type="submit"
            disabled={staffViewOnly}
            className={`px-4 py-2 rounded text-black font-semibold ${
              staffViewOnly
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600"
            }`}
          >
            {formData.id ? "Save Changes" : "Add Category"}
          </button>
        </form>
      </div>

      {/* ==================== Table ==================== */}
      <div className="overflow-auto">
        <table className="min-w-full bg-gray-700 rounded shadow">
          <thead>
            <tr className="text-left">
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((c) => (
              <tr key={c.id} className="border-t border-gray-600">
                <td className="px-4 py-2">{c.name}</td>

                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 rounded font-semibold ${
                      c.is_active ? "bg-green-400" : "bg-red-400"
                    }`}
                  >
                    {c.is_active ? "Active" : "Disabled"}
                  </span>
                </td>

                <td className="px-4 py-2 flex space-x-2">
                  <button
                    onClick={() => handleEdit(c)}
                    disabled={staffViewOnly}
                    className={`px-2 py-1 rounded text-black ${
                      staffViewOnly
                        ? "bg-gray-500 cursor-not-allowed"
                        : "bg-yellow-400 hover:bg-yellow-500"
                    }`}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleToggleStatus(c)}
                    disabled={staffViewOnly}
                    className={`px-2 py-1 rounded text-black ${
                      staffViewOnly
                        ? "bg-gray-500 cursor-not-allowed"
                        : c.is_active
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-green-500 hover:bg-green-600"
                    }`}
                  >
                    {c.is_active ? "Disable" : "Enable"}
                  </button>

                  <button
                    onClick={() => handleDelete(c.id)}
                    disabled={staffViewOnly}
                    className={`px-2 py-1 rounded text-black ${
                      staffViewOnly
                        ? "bg-gray-500 cursor-not-allowed"
                        : "bg-gray-500 hover:bg-gray-600"
                    }`}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Categories;
