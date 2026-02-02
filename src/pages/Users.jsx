// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Users = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [newUser, setNewUser] = useState({ username: "", password: "", role: "STAFF" });
//   const [editUser, setEditUser] = useState(null);
//   const [message, setMessage] = useState("");

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get("/api/users");
//       setUsers(res.data);
//     } catch (err) {
//       console.error("GET USERS ERROR:", err);
//       setMessage("Failed to fetch users!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // ================== CREATE USER ==================
//   const handleCreate = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("/api/users", newUser);
//       setMessage(res.data.message);
//       setNewUser({ username: "", password: "", role: "STAFF" });
//       fetchUsers();
//     } catch (err) {
//       console.error("CREATE USER ERROR:", err);
//       setMessage(err.response?.data?.message || "Failed to create user!");
//     }
//   };

//   // ================== UPDATE USER ==================
//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.put(`/api/users/${editUser.id}`, editUser);
//       setMessage(res.data.message);
//       setEditUser(null);
//       fetchUsers();
//     } catch (err) {
//       console.error("UPDATE USER ERROR:", err);
//       setMessage(err.response?.data?.message || "Failed to update user!");
//     }
//   };

//   // ================== TOGGLE STATUS ==================
//   const handleToggleStatus = async (user) => {
//     try {
//       const res = await axios.put(`/api/users/${user.id}/status`, {
//         status: !user.status,
//       });
//       setMessage(res.data.message);
//       fetchUsers();
//     } catch (err) {
//       console.error("TOGGLE STATUS ERROR:", err);
//       setMessage("Failed to toggle status!");
//     }
//   };

//   // ================== DELETE USER ==================
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this user?")) return;
//     try {
//       const res = await axios.delete(`/api/users/${id}`);
//       setMessage(res.data.message);
//       fetchUsers();
//     } catch (err) {
//       console.error("DELETE USER ERROR:", err);
//       setMessage("Failed to delete user!");
//     }
//   };

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div className="container">
//       <h2>Users Management</h2>
//       {message && <p style={{ color: "red" }}>{message}</p>}

//       {/* ===== CREATE USER FORM ===== */}
//       <form onSubmit={editUser ? handleUpdate : handleCreate}>
//         <input
//           type="text"
//           placeholder="Username"
//           value={editUser ? editUser.username : newUser.username}
//           onChange={(e) =>
//             editUser
//               ? setEditUser({ ...editUser, username: e.target.value })
//               : setNewUser({ ...newUser, username: e.target.value })
//           }
//           required
//         />
//         {!editUser && (
//           <input
//             type="password"
//             placeholder="Password"
//             value={newUser.password}
//             onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
//             required
//           />
//         )}
//         <select
//           value={editUser ? editUser.role : newUser.role}
//           onChange={(e) =>
//             editUser ? setEditUser({ ...editUser, role: e.target.value }) : setNewUser({ ...newUser, role: e.target.value })
//           }
//         >
//           <option value="ADMIN">ADMIN</option>
//           <option value="STAFF">STAFF</option>
//         </select>
//         <button type="submit">{editUser ? "Update User" : "Add User"}</button>
//         {editUser && <button onClick={() => setEditUser(null)}>Cancel</button>}
//       </form>

//       {/* ===== USERS TABLE ===== */}
//       <table border="1" cellPadding="8">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Username</th>
//             <th>Role</th>
//             <th>Status</th>
//             <th>Created At</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((u) => (
//             <tr key={u.id}>
//               <td>{u.id}</td>
//               <td>{u.username}</td>
//               <td>{u.role}</td>
//               <td>{u.status ? "Active" : "Disabled"}</td>
//               <td>{new Date(u.created_at).toLocaleString()}</td>
//               <td>
//                 <button onClick={() => setEditUser(u)}>Edit</button>
//                 <button onClick={() => handleToggleStatus(u)}>
//                   {u.status ? "Disable" : "Enable"}
//                 </button>
//                 <button onClick={() => handleDelete(u.id)}>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Users;




// import { useEffect, useState } from "react";
// import api from "../services/api";

// function Users() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [formData, setFormData] = useState({
//     id: null,
//     username: "",
//     password: "",
//     role: "STAFF",
//   });

//   // ==================== Fetch Users ====================
//   const fetchUsers = async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/users");
//       setUsers(res.data);
//     } catch (err) {
//       console.error("GET USERS ERROR:", err);
//       alert("Failed to fetch users. Check console.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // ==================== Add / Edit User ====================
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!formData.username.trim() || (!formData.id && !formData.password)) {
//       alert("Username and password required!");
//       return;
//     }

//     try {
//       if (formData.id) {
//         // Edit existing user
//         await api.put(`/users/${formData.id}`, {
//           username: formData.username,
//           role: formData.role,
//           password: formData.password || undefined,
//         });
//         alert("User updated successfully!");
//       } else {
//         // Add new user
//         await api.post("/users", formData);
//         alert("User added successfully!");
//       }
//       setFormData({ id: null, username: "", password: "", role: "STAFF" });
//       fetchUsers();
//     } catch (err) {
//       console.error("USER SAVE ERROR:", err.response || err);
//       alert(err.response?.data?.message || "Failed to save user!");
//     }
//   };

//   // ==================== Edit User ====================
//   const handleEdit = (user) => {
//     setFormData({
//       id: user.id,
//       username: user.username,
//       password: "",
//       role: user.role,
//     });
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // ==================== Enable / Disable User ====================
//   const handleToggleStatus = async (user) => {
//     try {
//       await api.put(`/users/${user.id}/status`, {
//         is_active: !user.is_active,
//       });
//       fetchUsers();
//     } catch (err) {
//       console.error("USER TOGGLE ERROR:", err.response || err);
//       alert("Failed to change user status!");
//     }
//   };

//   // ==================== Delete User ====================
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this user?")) return;
//     try {
//       await api.delete(`/users/${id}`);
//       fetchUsers();
//       alert("User deleted successfully!");
//     } catch (err) {
//       console.error("USER DELETE ERROR:", err.response || err);
//       alert(err.response?.data?.message || "Failed to delete user!");
//     }
//   };

//   // ==================== Render ====================
//   if (loading) return <p className="text-white">Loading users...</p>;

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6">Users</h1>

//       {/* ==================== Add/Edit User Form ==================== */}
//       <div className="bg-gray-700 p-6 rounded shadow mb-4">
//         <form onSubmit={handleSubmit} className="flex space-x-2 items-end">
//           <input
//             type="text"
//             className="p-2 rounded text-black flex-1"
//             placeholder="Username"
//             value={formData.username}
//             onChange={(e) =>
//               setFormData({ ...formData, username: e.target.value })
//             }
//           />
//           <input
//             type="password"
//             className="p-2 rounded text-black flex-1"
//             placeholder="Password"
//             value={formData.password}
//             onChange={(e) =>
//               setFormData({ ...formData, password: e.target.value })
//             }
//           />
//           <select
//             className="p-2 rounded text-black"
//             value={formData.role}
//             onChange={(e) =>
//               setFormData({ ...formData, role: e.target.value })
//             }
//           >
//             <option value="STAFF">STAFF</option>
//             <option value="ADMIN">ADMIN</option>
//           </select>
//           <button
//             type="submit"
//             className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-black font-semibold"
//           >
//             {formData.id ? "Save Changes" : "Add User"}
//           </button>
//         </form>
//       </div>

//       {/* ==================== Users Table ==================== */}
//       <div className="overflow-auto">
//         <table className="min-w-full bg-gray-700 rounded shadow">
//           <thead>
//             <tr className="text-left">
//               <th className="px-4 py-2">Username</th>
//               <th className="px-4 py-2">Role</th>
//               <th className="px-4 py-2">Status</th>
//               <th className="px-4 py-2">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.map((u) => (
//               <tr key={u.id} className="border-t border-gray-600">
//                 <td className="px-4 py-2">{u.username}</td>
//                 <td className="px-4 py-2">{u.role}</td>
//                 <td className="px-4 py-2">
//                   <span
//                     className={`px-2 py-1 rounded font-semibold ${
//                       u.is_active ? "bg-green-400" : "bg-red-400"
//                     }`}
//                   >
//                     {u.is_active ? "Active" : "Inactive"}
//                   </span>
//                 </td>
//                 <td className="px-4 py-2 flex space-x-2">
//                   <button
//                     className="bg-yellow-400 hover:bg-yellow-500 px-2 py-1 rounded text-black"
//                     onClick={() => handleEdit(u)}
//                   >
//                     Edit
//                   </button>
//                   <button
//                     className={`px-2 py-1 rounded text-black ${
//                       u.is_active
//                         ? "bg-red-500 hover:bg-red-600"
//                         : "bg-green-500 hover:bg-green-600"
//                     }`}
//                     onClick={() => handleToggleStatus(u)}
//                   >
//                     {u.is_active ? "Disable" : "Enable"}
//                   </button>
//                   <button
//                     className="bg-gray-500 hover:bg-gray-600 px-2 py-1 rounded text-black"
//                     onClick={() => handleDelete(u.id)}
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

// export default Users;






// import { useEffect, useState } from "react";
// import api from "../services/api";
// import { getUser } from "../utils/auth"; // must return logged-in user from token

// function Users() {
//   const loggedUser = getUser(); // { id, username, role }
//   const isAdmin = loggedUser?.role === "ADMIN";

//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [formData, setFormData] = useState({
//     id: null,
//     username: "",
//     password: "",
//     role: "STAFF",
//   });

//   // ==================== Fetch Users ====================
//   const fetchUsers = async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/users"); // ADMIN + STAFF allowed
//       setUsers(res.data);
//     } catch (err) {
//       console.error("GET USERS ERROR:", err.response || err);
//       alert(err.response?.data?.message || "Failed to fetch users");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // ==================== Add / Edit User (ADMIN ONLY) ====================
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!isAdmin) return;

//     if (!formData.username.trim() || (!formData.id && !formData.password)) {
//       alert("Username and password required!");
//       return;
//     }

//     try {
//       if (formData.id) {
//         await api.put(`/users/${formData.id}`, {
//           username: formData.username,
//           role: formData.role,
//           password: formData.password || undefined,
//         });
//         alert("User updated successfully!");
//       } else {
//         await api.post("/users", formData);
//         alert("User added successfully!");
//       }

//       setFormData({ id: null, username: "", password: "", role: "STAFF" });
//       fetchUsers();
//     } catch (err) {
//       console.error("USER SAVE ERROR:", err.response || err);
//       alert(err.response?.data?.message || "Failed to save user");
//     }
//   };

//   // ==================== Edit ====================
//   const handleEdit = (user) => {
//     if (!isAdmin) return;

//     setFormData({
//       id: user.id,
//       username: user.username,
//       password: "",
//       role: user.role,
//     });
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // ==================== Enable / Disable ====================
//   const handleToggleStatus = async (user) => {
//     if (!isAdmin) return;

//     try {
//       await api.put(`/users/${user.id}/status`, {
//         is_active: !user.is_active,
//       });
//       fetchUsers();
//     } catch (err) {
//       console.error("USER TOGGLE ERROR:", err.response || err);
//       alert("Failed to change user status");
//     }
//   };

//   // ==================== Delete ====================
//   const handleDelete = async (id) => {
//     if (!isAdmin) return;
//     if (!window.confirm("Are you sure you want to delete this user?")) return;

//     try {
//       await api.delete(`/users/${id}`);
//       fetchUsers();
//       alert("User deleted successfully!");
//     } catch (err) {
//       console.error("USER DELETE ERROR:", err.response || err);
//       alert(err.response?.data?.message || "Failed to delete user");
//     }
//   };

//   // ==================== Render ====================
//   if (loading) return <p className="text-white">Loading users...</p>;

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6">Users</h1>

//       {/* ==================== Add / Edit Form (ADMIN ONLY) ==================== */}
//       {isAdmin && (
//         <div className="bg-gray-700 p-6 rounded shadow mb-4">
//           <form onSubmit={handleSubmit} className="flex space-x-2 items-end">
//             <input
//               type="text"
//               className="p-2 rounded text-black flex-1"
//               placeholder="Username"
//               value={formData.username}
//               onChange={(e) =>
//                 setFormData({ ...formData, username: e.target.value })
//               }
//             />
//             <input
//               type="password"
//               className="p-2 rounded text-black flex-1"
//               placeholder="Password"
//               value={formData.password}
//               onChange={(e) =>
//                 setFormData({ ...formData, password: e.target.value })
//               }
//             />
//             <select
//               className="p-2 rounded text-black"
//               value={formData.role}
//               onChange={(e) =>
//                 setFormData({ ...formData, role: e.target.value })
//               }
//             >
//               <option value="STAFF">STAFF</option>
//               <option value="ADMIN">ADMIN</option>
//             </select>
//             <button
//               type="submit"
//               className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-black font-semibold"
//             >
//               {formData.id ? "Save Changes" : "Add User"}
//             </button>
//           </form>
//         </div>
//       )}

//       {/* ==================== Users Table ==================== */}
//       <div className="overflow-auto">
//         <table className="min-w-full bg-gray-700 rounded shadow">
//           <thead>
//             <tr className="text-left">
//               <th className="px-4 py-2">Username</th>
//               <th className="px-4 py-2">Role</th>
//               <th className="px-4 py-2">Status</th>
//               <th className="px-4 py-2">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.map((u) => (
//               <tr key={u.id} className="border-t border-gray-600">
//                 <td className="px-4 py-2">{u.username}</td>
//                 <td className="px-4 py-2">{u.role}</td>
//                 <td className="px-4 py-2">
//                   <span
//                     className={`px-2 py-1 rounded font-semibold ${
//                       u.is_active ? "bg-green-400" : "bg-red-400"
//                     }`}
//                   >
//                     {u.is_active ? "Active" : "Inactive"}
//                   </span>
//                 </td>

//                 <td className="px-4 py-2 flex space-x-2">
//                   {isAdmin ? (
//                     <>
//                       <button
//                         className="bg-yellow-400 hover:bg-yellow-500 px-2 py-1 rounded text-black"
//                         onClick={() => handleEdit(u)}
//                       >
//                         Edit
//                       </button>
//                       <button
//                         className={`px-2 py-1 rounded text-black ${
//                           u.is_active
//                             ? "bg-red-500 hover:bg-red-600"
//                             : "bg-green-500 hover:bg-green-600"
//                         }`}
//                         onClick={() => handleToggleStatus(u)}
//                       >
//                         {u.is_active ? "Disable" : "Enable"}
//                       </button>
//                       <button
//                         className="bg-gray-500 hover:bg-gray-600 px-2 py-1 rounded text-black"
//                         onClick={() => handleDelete(u.id)}
//                       >
//                         Delete
//                       </button>
//                     </>
//                   ) : (
//                     <span className="text-gray-400 italic">No permission</span>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default Users;





import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import api from "../services/api";

function Users() {
  // staffViewOnly = true for STAFF, false for ADMIN
  const { staffViewOnly } = useOutletContext();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    id: null,
    username: "",
    password: "",
    role: "STAFF",
  });

  // ==================== Fetch Users ====================
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error("GET USERS ERROR:", err);
      alert("Failed to fetch users. Check console.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ==================== Add / Edit ====================
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (staffViewOnly) return;

    if (!formData.username.trim() || (!formData.id && !formData.password)) {
      alert("Username and password required!");
      return;
    }

    try {
      if (formData.id) {
        await api.put(`/users/${formData.id}`, {
          username: formData.username,
          role: formData.role,
          password: formData.password || undefined,
        });
        alert("User updated successfully!");
      } else {
        await api.post("/users", formData);
        alert("User added successfully!");
      }

      setFormData({ id: null, username: "", password: "", role: "STAFF" });
      fetchUsers();
    } catch (err) {
      console.error("USER SAVE ERROR:", err.response || err);
      alert(err.response?.data?.message || "Failed to save user!");
    }
  };

  // ==================== Edit ====================
  const handleEdit = (user) => {
    if (staffViewOnly) return;

    setFormData({
      id: user.id,
      username: user.username,
      password: "",
      role: user.role,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ==================== Enable / Disable ====================
  const handleToggleStatus = async (user) => {
    if (staffViewOnly) return;

    try {
      await api.put(`/users/${user.id}/status`, {
        is_active: !user.is_active,
      });
      fetchUsers();
    } catch (err) {
      console.error("USER TOGGLE ERROR:", err);
      alert("Failed to change user status!");
    }
  };

  // ==================== Delete ====================
  const handleDelete = async (id) => {
    if (staffViewOnly) return;
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await api.delete(`/users/${id}`);
      fetchUsers();
      alert("User deleted successfully!");
    } catch (err) {
      console.error("USER DELETE ERROR:", err);
      alert("Failed to delete user!");
    }
  };

  // ==================== Render ====================
  if (loading) return <p className="text-white">Loading users...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Users</h1>

      {/* ==================== Add/Edit User Form ==================== */}
      <div className="bg-gray-700 p-6 rounded shadow mb-4">
        <form onSubmit={handleSubmit} className="flex space-x-2 items-end">
          <input
            type="text"
            className={`p-2 rounded text-black flex-1 ${
              staffViewOnly ? "bg-gray-400 cursor-not-allowed" : ""
            }`}
            placeholder="Username"
            value={formData.username}
            onChange={(e) =>
              staffViewOnly
                ? null
                : setFormData({ ...formData, username: e.target.value })
            }
            disabled={staffViewOnly}
          />

          <input
            type="password"
            className={`p-2 rounded text-black flex-1 ${
              staffViewOnly ? "bg-gray-400 cursor-not-allowed" : ""
            }`}
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              staffViewOnly
                ? null
                : setFormData({ ...formData, password: e.target.value })
            }
            disabled={staffViewOnly}
          />

          <select
            className={`p-2 rounded text-black ${
              staffViewOnly ? "bg-gray-400 cursor-not-allowed" : ""
            }`}
            value={formData.role}
            onChange={(e) =>
              staffViewOnly
                ? null
                : setFormData({ ...formData, role: e.target.value })
            }
            disabled={staffViewOnly}
          >
            <option value="STAFF">STAFF</option>
            <option value="ADMIN">ADMIN</option>
          </select>

          <button
            type="submit"
            className={`px-4 py-2 rounded text-black font-semibold ${
              staffViewOnly
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-green-500 hover:bg-green-600"
            }`}
            disabled={staffViewOnly}
          >
            {formData.id ? "Save Changes" : "Add User"}
          </button>
        </form>
      </div>

      {/* ==================== Users Table ==================== */}
      <div className="overflow-auto">
        <table className="min-w-full bg-gray-700 rounded shadow">
          <thead>
            <tr className="text-left">
              <th className="px-4 py-2">Username</th>
              <th className="px-4 py-2">Role</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-gray-600">
                <td className="px-4 py-2">{u.username}</td>
                <td className="px-4 py-2">{u.role}</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 rounded font-semibold ${
                      u.is_active ? "bg-green-400" : "bg-red-400"
                    }`}
                  >
                    {u.is_active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-2 flex space-x-2">
                  <button
                    className={`px-2 py-1 rounded text-black ${
                      staffViewOnly
                        ? "bg-gray-500 cursor-not-allowed"
                        : "bg-yellow-400 hover:bg-yellow-500"
                    }`}
                    onClick={() => handleEdit(u)}
                    disabled={staffViewOnly}
                  >
                    Edit
                  </button>

                  <button
                    className={`px-2 py-1 rounded text-black ${
                      staffViewOnly
                        ? "bg-gray-500 cursor-not-allowed"
                        : u.is_active
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-green-500 hover:bg-green-600"
                    }`}
                    onClick={() => handleToggleStatus(u)}
                    disabled={staffViewOnly}
                  >
                    {u.is_active ? "Disable" : "Enable"}
                  </button>

                  <button
                    className={`px-2 py-1 rounded text-black ${
                      staffViewOnly
                        ? "bg-gray-500 cursor-not-allowed"
                        : "bg-gray-500 hover:bg-gray-600"
                    }`}
                    onClick={() => handleDelete(u.id)}
                    disabled={staffViewOnly}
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

export default Users;
