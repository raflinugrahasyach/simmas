import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./admin/AdminDashboard";
import AdminDudi from "./admin/AdminDudi";
import ManajementAdmin from "./admin/ManajementAdmin";
import PengaturanAdmin from "./admin/PengaturanAdmin";
import GuruDashboard from "./guru/GuruDashboard";
import GuruDudi from "./guru/GuruDudi";
import MagangGuru from "./guru/MagangGuru";
import ManajementJurnalGuru from "./guru/ManajementJurnalGuru";
import SiswaDashboard from "./siswa/SiswaDashboard";
import SiswaDudi from "./siswa/SiswaDudi";
import MagangSiswa from "./siswa/MagangSiswa";
import ManajementJurnalSiswa from "./siswa/ManajementJurnalSiswa";

function App() {
  return (
    <Routes>
      {/* Login Route */}
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      
      {/* Admin Routes */}
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/admin-dudi" element={<AdminDudi />} />
      <Route path="/admin-manajemen" element={<ManajementAdmin />} />
      <Route path="/admin-pengaturan" element={<PengaturanAdmin />} />
      
      {/* Guru Routes */}
      <Route path="/guru-dashboard" element={<GuruDashboard />} />
      <Route path="/guru-dudi" element={<GuruDudi />} />
      <Route path="/guru-magang" element={<MagangGuru />} />
      <Route path="/guru-jurnal" element={<ManajementJurnalGuru />} />
      
      {/* Siswa Routes */}
      <Route path="/siswa-dashboard" element={<SiswaDashboard />} />
      <Route path="/siswa-dudi" element={<SiswaDudi />} />
      <Route path="/siswa-magang" element={<MagangSiswa />} />
      <Route path="/siswa-jurnal" element={<ManajementJurnalSiswa />} />
      
      {/* Fallback - redirect ke login jika route tidak ditemukan */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;

// import { useState } from "react";
// import AppRoutes from "./routes/AppRoutes";
// import AdminDashboard from "./pages/AdminDashboard";

// function App() {
//   // Simulasi user login (bisa diambil dari API / context / localStorage)
//   const [currentUser] = useState({
//     name: "Admin Sistem",
//     role: "Admin"
//   });

//   return (
//     <>
//       {currentUser.role === "Admin" ? (
//         <AdminDashboard />
//       ) : (
//         <AppRoutes />
//       )}
//     </>
//   );
// }

// export default App;
