// import Login from "./pages/Login";

// function App() {
//   return <Login />;
// }

// export default App;




// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Login */}
//         <Route path="/login" element={<Login />} />

//         {/* Dashboard */}
//         <Route path="/dashboard" element={<Dashboard />} />

//         {/* Default */}
//         <Route path="/" element={<Navigate to="/login" />} />

//         {/* Catch-all */}
//         <Route path="*" element={<Navigate to="/login" />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;



// import { Routes, Route, Navigate } from "react-router-dom";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Customers from "./pages/Customers";

// function App() {
//   return (
//     <Routes>
//       <Route path="/login" element={<Login />} />
//       <Route path="/dashboard" element={<Dashboard />} />
//       <Route path="/customers" element={<Customers />} />

//       {/* Default redirect */}
//       <Route path="/" element={<Navigate to="/login" />} />
//       <Route path="*" element={<Navigate to="/login" />} />
//     </Routes>
//   );
// }

// export default App;




// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import DashboardLayout from "./layouts/DashboardLayout";
// import Dashboard from "./pages/Dashboard";
// import Customers from "./pages/Customers";
// import Login from "./pages/Login";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/login" element={<Login />} />

//         {/* Protected Layout */}
//         <Route element={<DashboardLayout />}>
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/customers" element={<Customers />} />
//         </Route>
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;




import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Categories from "./pages/Categories";
import Visits from "./pages/Visits";
import Users from "./pages/Users";
import Charts from "./pages/Charts";
import Exports from "./pages/Exports";
import ExportHistory from "./pages/ExportHistory";
import Login from "./pages/Login";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Protected Layout */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/users" element={<Users />} />
        <Route path="/visits" element={<Visits />} />
        <Route path="/charts" element={<Charts />} />
        <Route path="/exports" element={<Exports />} />
        <Route path="/export-history" element={<ExportHistory />} />
      </Route>

      {/* Default route */}
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}

export default App;
