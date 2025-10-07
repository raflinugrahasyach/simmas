import React, { useState, useEffect } from "react";
import "../admin/AdminDashboard.css"; // kita pakai CSS yang sama biar konsisten
import {
  FaBuilding,
  FaUsers,
  FaSchool,
  FaChalkboardTeacher,
  FaBook,
  FaGraduationCap,
  FaSignOutAlt,
} from "react-icons/fa";

interface Siswa {
  id: number;
  nama: string;
  email: string;
}

const SiswaDashboard: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [siswa, setSiswa] = useState<Siswa | null>(null);
  const [showFlyout, setShowFlyout] = useState(false);

  useEffect(() => {
    // Ambil data siswa dari backend
    fetch("http://localhost:5000/api/siswa/profile", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setSiswa(data))
      .catch((err) => console.error("Fetch siswa error:", err));
  }, []);

  const handleLogout = () => {
    // Implementasi logout
    console.log("Logging out...");
    // Redirect ke halaman login atau clear session
    // window.location.href = '/login';
  };

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <FaSchool className="logo" />
          <div>
            <h2>SIMMAS</h2>
            <p>Panel Siswa</p>
          </div>
        </div>

        <nav className="menu">
          <div
            className={`menu-item ${activeMenu === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveMenu("dashboard")}
          >
            <FaChalkboardTeacher />
            <div>
              <b>Dashboard</b>
              <p>Ringkasan sistem</p>
            </div>
          </div>
          <div
            className={`menu-item ${activeMenu === "dudi" ? "active" : ""}`}
            onClick={() => setActiveMenu("dudi")}
          >
            <FaBuilding />
            <div>
              <b>DUDI</b>
              <p>Tempat Magang</p>
            </div>
          </div>
          <div
            className={`menu-item ${activeMenu === "users" ? "active" : ""}`}
            onClick={() => setActiveMenu("users")}
          >
            <FaGraduationCap />
            <div>
              <b>Profil</b>
              <p>Data diri saya</p>
            </div>
          </div>
          <div
            className={`menu-item ${activeMenu === "settings" ? "active" : ""}`}
            onClick={() => setActiveMenu("settings")}
          >
            <FaBook />
            <div>
              <b>Logbook</b>
              <p>Catatan harian</p>
            </div>
          </div>
        </nav>

        <div className="sidebar-footer">
          <FaSchool />
          <div>
            <b>SMK Negeri 1 Jenangan</b>
            <p>Sistem Pelaporan v1.0</p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="main">
        <header className="topbar">
          <div>
            <h2>SMK Negeri 1 Jenangan</h2>
            <p>Sistem Manajemen Magang Siswa</p>
          </div>
          
          {/* User Info with Flyout */}
          <div className="user-info-wrapper">
            <div 
              className="user-info"
              onClick={() => setShowFlyout(!showFlyout)}
            >
              <FaUsers className="icon" />
              <div>
                <b>{siswa ? siswa.nama : "Loading..."}</b>
                <p>Siswa</p>
              </div>
            </div>

            {showFlyout && (
              <div className="flyout-menu">
                <div className="flyout-header">
                  <b>{siswa ? siswa.nama : "Loading..."}</b>
                  <p>{siswa ? siswa.email : "..."}</p>
                </div>
                <div className="flyout-divider"></div>
                <button className="logout-button" onClick={handleLogout}>
                  <FaSignOutAlt />
                  Logout
                </button>
              </div>
            )}
          </div>
        </header>

        <section className="content">
          <h2>
            Selamat datang, <b>{siswa ? siswa.nama : "..."}</b>
          </h2>
          <p>
            Gunakan menu di samping untuk mengakses fitur-fitur sistem pelaporan magang
          </p>
        </section>
      </main>
    </div>
  );
};

export default SiswaDashboard;