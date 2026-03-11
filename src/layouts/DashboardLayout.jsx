// import { useState } from "react";
// import { Outlet, useNavigate, useLocation } from "react-router-dom";
// import { getUser, isAdmin, isStaff } from "../utils/auth";

// function DashboardLayout() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const user = getUser();
//   const [showLogoutModal, setShowLogoutModal] = useState(false);

//   if (!user) {
//     navigate("/login");
//     return null;
//   }

//   const itemClass = (path) =>
//     location.pathname === path
//       ? "text-green-400 font-semibold cursor-pointer"
//       : "hover:text-green-400 cursor-pointer";

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   return (
//     <div className="min-h-screen flex bg-gray-900 text-white">
//       {/* ===== Sidebar ===== */}
//       <aside className="w-64 bg-gray-800 p-6 flex flex-col">
//         <h2 className="text-2xl font-bold mb-6">Xerox Dashboard</h2>

//         <p className="text-gray-400 mb-6">
//           Logged in as{" "}
//           <span className="text-green-400">
//             {user.username} ({user.role})
//           </span>
//         </p>

//         <ul className="flex-1 space-y-3">
//           {/* Common */}
//           <li className={itemClass("/dashboard")} onClick={() => navigate("/dashboard")}>
//             Dashboard
//           </li>

//           <li className={itemClass("/customers")} onClick={() => navigate("/customers")}>
//             Customers
//           </li>

//           {/* Staff */}
//           {isStaff() && (
//             <>
//               <li className={itemClass("/users")} onClick={() => navigate("/users")}>
//                 Users
//               </li>

//               <li
//                 className={itemClass("/export-history")}
//                 onClick={() => navigate("/export-history")}
//               >
//                 Export History
//               </li>
//             </>
//           )}

//           {/* Admin */}
//           {isAdmin() && (
//             <>
//               <li className={itemClass("/categories")} onClick={() => navigate("/categories")}>
//                 Categories
//               </li>

//               <li className={itemClass("/users")} onClick={() => navigate("/users")}>
//                 Users
//               </li>

//               <li className={itemClass("/visits")} onClick={() => navigate("/visits")}>
//                 Visits
//               </li>

//               <li className={itemClass("/charts")} onClick={() => navigate("/charts")}>
//                 Charts
//               </li>

//               <li className={itemClass("/exports")} onClick={() => navigate("/exports")}>
//                 Exports
//               </li>

//               <li
//                 className={itemClass("/export-history")}
//                 onClick={() => navigate("/export-history")}
//               >
//                 Export History
//               </li>
//             </>
//           )}
//         </ul>

//         <button
//           onClick={() => setShowLogoutModal(true)}
//           className="bg-red-500 hover:bg-red-600 text-black py-2 rounded font-semibold"
//         >
//           Logout
//         </button>
//       </aside>

//       {/* ===== Right Content ===== */}
//       <main className="flex-1 p-8 overflow-auto">
//         <Outlet />
//       </main>

//       {/* ===== Logout Confirmation Modal ===== */}
//       {showLogoutModal && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-gray-800 text-white p-6 rounded shadow-lg w-96">
//             <h3 className="text-xl font-bold mb-4">Confirm Logout</h3>
//             <p className="mb-6">Are you sure you want to logout?</p>
//             <div className="flex justify-end gap-4">
//               <button
//                 onClick={() => setShowLogoutModal(false)}
//                 className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleLogout}
//                 className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded"
//               >
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default DashboardLayout;







// import { useState } from "react";
// import { Outlet, useNavigate, useLocation } from "react-router-dom";
// import { getUser, isStaff } from "../utils/auth";

// function DashboardLayout() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const user = getUser();
//   const [showLogoutModal, setShowLogoutModal] = useState(false);

//   if (!user) {
//     navigate("/login");
//     return null;
//   }

//   const staffViewOnly = isStaff();
//   const itemClass = (path) =>
//     location.pathname === path
//       ? "text-green-400 font-semibold cursor-pointer"
//       : "hover:text-green-400 cursor-pointer";

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   return (
//     <div className="min-h-screen flex bg-gray-900 text-white">
//       {/* ===== Sidebar ===== */}
//       <aside className="w-64 bg-gray-800 p-6 flex flex-col">
//         <h2 className="text-2xl font-bold mb-6">Xerox Dashboard</h2>

//         <p className="text-gray-400 mb-6">
//           Logged in as{" "}
//           <span className="text-green-400">
//             {user.username} ({user.role})
//           </span>
//         </p>

//         <ul className="flex-1 space-y-3">
//           <li className={itemClass("/dashboard")} onClick={() => navigate("/dashboard")}>
//             Dashboard
//           </li>
//           <li className={itemClass("/customers")} onClick={() => navigate("/customers")}>
//             Customers
//           </li>
//           <li className={itemClass("/categories")} onClick={() => navigate("/categories")}>
//             Categories
//           </li>
//           <li className={itemClass("/users")} onClick={() => navigate("/users")}>
//             Users
//           </li>
//           <li className={itemClass("/visits")} onClick={() => navigate("/visits")}>
//             Visits
//           </li>
//           <li className={itemClass("/charts")} onClick={() => navigate("/charts")}>
//             Charts
//           </li>
//           <li className={itemClass("/exports")} onClick={() => navigate("/exports")}>
//             Exports
//           </li>
//           <li className={itemClass("/export-history")} onClick={() => navigate("/export-history")}>
//             Export History
//           </li>
//         </ul>

//         {/* Logout button */}
//         <button
//           onClick={() => setShowLogoutModal(true)}
//           className="bg-red-500 hover:bg-red-600 text-black py-2 rounded font-semibold"
//         >
//           Logout
//         </button>
//       </aside>

//       {/* ===== Right Content ===== */}
//       <main className="flex-1 p-8 overflow-auto">
//         {/* Pass staffViewOnly to pages */}
//         <Outlet context={{ staffViewOnly }} />
//       </main>

//       {/* ===== Logout Modal ===== */}
//       {showLogoutModal && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-gray-800 text-white p-6 rounded shadow-lg w-96">
//             <h3 className="text-xl font-bold mb-4">Confirm Logout</h3>
//             <p className="mb-6">Are you sure you want to logout?</p>
//             <div className="flex justify-end gap-4">
//               <button
//                 onClick={() => setShowLogoutModal(false)}
//                 className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleLogout}
//                 className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded"
//               >
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default DashboardLayout;





// import { useState, useEffect } from "react";
// import { Outlet, useNavigate, useLocation } from "react-router-dom";
// import { getUser, isStaff } from "../utils/auth";

// function DashboardLayout() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const user = getUser();
//   const [showLogoutModal, setShowLogoutModal] = useState(false);

//   // ✅ FIX: redirect after render
//   useEffect(() => {
//     if (!user) {
//       navigate("/login", { replace: true });
//     }
//   }, [user, navigate]);

//   if (!user) {
//     return null; // wait for redirect
//   }

//   const staffViewOnly = isStaff();

//   const itemClass = (path) =>
//     location.pathname === path
//       ? "text-green-400 font-semibold cursor-pointer"
//       : "hover:text-green-400 cursor-pointer";

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   return (
//     <div className="min-h-screen flex bg-gray-900 text-white">
//       {/* Sidebar */}
//       <aside className="w-64 bg-gray-800 p-6 flex flex-col">
//         <h2 className="text-2xl font-bold mb-6">Xerox Dashboard</h2>

//         <p className="text-gray-400 mb-6">
//           Logged in as{" "}
//           <span className="text-green-400">
//             {user.username} ({user.role})
//           </span>
//         </p>

//         <ul className="flex-1 space-y-3">
//           <li className={itemClass("/dashboard")} onClick={() => navigate("/dashboard")}>Dashboard</li>
//           <li className={itemClass("/customers")} onClick={() => navigate("/customers")}>Customers</li>
//           <li className={itemClass("/categories")} onClick={() => navigate("/categories")}>Categories</li>
//           <li className={itemClass("/users")} onClick={() => navigate("/users")}>Users</li>
//           <li className={itemClass("/visits")} onClick={() => navigate("/visits")}>Visits</li>
//           <li className={itemClass("/charts")} onClick={() => navigate("/charts")}>Charts</li>
//           <li className={itemClass("/exports")} onClick={() => navigate("/exports")}>Exports</li>
//           <li className={itemClass("/export-history")} onClick={() => navigate("/export-history")}>Export History</li>
//         </ul>

//         <button
//           onClick={() => setShowLogoutModal(true)}
//           className="bg-red-500 hover:bg-red-600 text-black py-2 rounded font-semibold"
//         >
//           Logout
//         </button>
//       </aside>

//       <main className="flex-1 p-8 overflow-auto">
//         <Outlet context={{ staffViewOnly }} />
//       </main>
//     </div>
//   );
// }

// export default DashboardLayout;




import { useState } from "react";
import { Outlet, useNavigate, useLocation, Navigate } from "react-router-dom";
import { getUser, isStaff } from "../utils/auth";

function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getUser();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // ✅ FIXED: Proper redirect (NO navigate() during render)
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const staffViewOnly = isStaff();

  const itemClass = (path) =>
    location.pathname === path
      ? "text-green-400 font-semibold cursor-pointer"
      : "hover:text-green-400 cursor-pointer";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">
      {/* ===== Sidebar ===== */}
      <aside className="w-64 bg-gray-800 p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-6">Xerox Dashboard</h2>

        <p className="text-gray-400 mb-6">
          Logged in as{" "}
          <span className="text-green-400">
            {user.username} ({user.role})
          </span>
        </p>

        <ul className="flex-1 space-y-3">
          <li
            className={itemClass("/dashboard")}
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </li>

          <li
            className={itemClass("/customers")}
            onClick={() => navigate("/customers")}
          >
            Customers
          </li>

          <li
            className={itemClass("/categories")}
            onClick={() => navigate("/categories")}
          >
            Categories
          </li>

          <li
            className={itemClass("/users")}
            onClick={() => navigate("/users")}
          >
            Users
          </li>

          <li
            className={itemClass("/visits")}
            onClick={() => navigate("/visits")}
          >
            Visits
          </li>

          <li
            className={itemClass("/charts")}
            onClick={() => navigate("/charts")}
          >
            Charts
          </li>

          <li
            className={itemClass("/exports")}
            onClick={() => navigate("/exports")}
          >
            Exports
          </li>

          <li
            className={itemClass("/export-history")}
            onClick={() => navigate("/export-history")}
          >
            Export History
          </li>
        </ul>

        {/* Logout button */}
        <button
          onClick={() => setShowLogoutModal(true)}
          className="bg-red-500 hover:bg-red-600 text-black py-2 rounded font-semibold"
        >
          Logout
        </button>
      </aside>

      {/* ===== Right Content ===== */}
      <main className="flex-1 p-8 overflow-auto">
        <Outlet context={{ staffViewOnly }} />
      </main>

      {/* ===== Logout Modal ===== */}
      {showLogoutModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-gray-800 text-white p-6 rounded shadow-lg w-96">
            <h3 className="text-xl font-bold mb-4">Confirm Logout</h3>
            <p className="mb-6">Are you sure you want to logout?</p>

            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DashboardLayout;
