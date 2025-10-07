import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../admin/AdminDashboard.css";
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

interface SchoolSettings {
  nama_sekolah: string;
}

const SiswaDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [siswa, setSiswa] = useState<Siswa | null>(null);
  const [schoolName, setSchoolName] = useState("Loading...");
  const [showFlyout, setShowFlyout] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const userMenuRef = useRef<HTMLDivElement>(null);

  const handleMenuClick = (menu: string) => {
    setActiveMenu(menu);
    
    // Navigasi ke halaman yang sesuai
    switch(menu) {
      case "dashboard":
        navigate("/siswa-dashboard");
        break;
      case "dudi":
        navigate("/siswa-dudi");
        break;
      case "magang":
        navigate("/siswa-magang");
        break;
      case "jurnal":
        navigate("/siswa-jurnal");
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const token = localStorage.getItem("token");
        
        // Jika tidak ada token, langsung redirect ke login
        if (!token) {
          console.log("No token found, redirecting to login...");
          navigate("/login");
          return;
        }

        const headers: HeadersInit = {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        };

        const fetchOptions: RequestInit = {
          credentials: "include",
          headers: headers,
        };

        // Fetch data siswa
        const siswaRes = await fetch("http://localhost:5000/api/siswa/email", fetchOptions);
        
        // Cek status response
        if (siswaRes.status === 401 || siswaRes.status === 403) {
          console.log("Unauthorized access, clearing token and redirecting...");
          localStorage.removeItem("token");
          sessionStorage.clear();
          navigate("/login");
          return;
        }

        if (!siswaRes.ok) {
          console.error("Failed to fetch siswa data:", siswaRes.status);
          // Jangan redirect, tampilkan data default
          setSiswa({ id: 0, nama: "", email: "" });
        } else {
          const siswaData = await siswaRes.json();
          setSiswa(siswaData);
        }

        // Fetch school settings
        const schoolRes = await fetch("http://localhost:5000/api/school_settings", fetchOptions);
        
        if (schoolRes.ok) {
          const schoolData: SchoolSettings = await schoolRes.json();
          setSchoolName(schoolData.nama_sekolah);
        } else {
          setSchoolName("SMK Negeri 1 Jenangan");
        }

        setIsLoading(false);
      } catch (err) {
        console.error("Fetch error:", err);
        setIsLoading(false);
        // Tampilkan data default jika ada error, jangan redirect
        setSiswa({ id: 0, nama: "Siswa", email: "" });
        setSchoolName("SMK Negeri 1 Jenangan");
      }
    };
    
    fetchData();
  }, [navigate]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowFlyout(false);
      }
    };

    if (showFlyout) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showFlyout]);

  const handleLogout = () => {
    console.log("Logging out..."); // Debug log
    
    // Hapus semua data authentication
    localStorage.removeItem("token");
    sessionStorage.clear();
    
    // Tutup flyout menu
    setShowFlyout(false);
    
    // Redirect ke halaman login
    navigate("/login", { replace: true });
  };

  // Tampilkan loading state
  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '18px',
        color: '#6b7280'
      }}>
        Loading...
      </div>
    );
  }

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
            onClick={() => handleMenuClick("dashboard")}
          >
            <FaChalkboardTeacher />
            <div>
              <b>Dashboard</b>
              <p>Ringkasan sistem</p>
            </div>
          </div>
          <div
            className={`menu-item ${activeMenu === "dudi" ? "active" : ""}`}
            onClick={() => handleMenuClick("dudi")}
          >
            <FaBuilding />
            <div>
              <b>DUDI</b>
              <p>Tempat Magang</p>
            </div>
          </div>
          <div
            className={`menu-item ${activeMenu === "magang" ? "active" : ""}`}
            onClick={() => handleMenuClick("magang")}
          >
            <FaGraduationCap />
            <div>
              <b>Magang</b>
              <p>Program magang</p>
            </div>
          </div>
          <div
            className={`menu-item ${activeMenu === "jurnal" ? "active" : ""}`}
            onClick={() => handleMenuClick("jurnal")}
          >
            <FaBook />
            <div>
              <b>Jurnal Harian</b>
              <p>Catatan harian</p>
            </div>
          </div>
        </nav>

        <div className="sidebar-footer">
          <FaSchool />
          <div>
            <b>{schoolName}</b>
            <p>Sistem Pelaporan v1.0</p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="main">
        <header className="topbar">
          <div>
            <h2>{schoolName}</h2>
            <p>Sistem Manajemen Magang Siswa</p>
          </div>
          
          {/* User Info with Flyout */}
          <div className="user-info-wrapper" ref={userMenuRef}>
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
                  <b>Profile</b>
                </div>
                <div className="flyout-divider"></div>
                <button className="logout-button" onClick={handleLogout}>
                  <FaSignOutAlt />
                  <b>Log Out</b>
                </button>
              </div>
            )}
          </div>
        </header>

        <section className="content">
          <h2>
            Selamat datang, {siswa ? <b>{siswa.nama}</b> : <span>...</span>}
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