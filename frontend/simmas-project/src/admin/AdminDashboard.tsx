// AdminDashboard.tsx - Updated with better error handling
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";
import {
  FaBuilding,
  FaUsers,
  FaCog,
  FaSchool,
  FaBook,
  FaChalkboardTeacher,
  FaSignOutAlt,
} from "react-icons/fa";

interface DashboardStats {
  students: number;
  dudi: number;
  interns: number;
  logbooks: number;
}

interface Internship {
  id: number;
  studentName: string;
  dudiName: string;
  startDate: string;
  endDate: string;
  status: string;
}

interface Dudi {
  id: number;
  name: string;
  address: string;
  phone: string;
  studentCount: number;
}

interface Logbook {
  id: number;
  kegiatan: string;
  tanggal: string;
  kendala: string;
  status: string;
}

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats>({
    students: 0,
    dudi: 0,
    interns: 0,
    logbooks: 0,
  });

  const [internships, setInternships] = useState<Internship[]>([]);
  const [dudiList, setDudiList] = useState<Dudi[]>([]);
  const [logbooks, setLogbooks] = useState<Logbook[]>([]);
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const token = localStorage.getItem("token");
        
        const headers: HeadersInit = {
          "Content-Type": "application/json",
        };
        
        if (token) {
          headers["Authorization"] = `Bearer ${token}`;
        }

        const fetchOptions: RequestInit = {
          credentials: "include",
          headers: headers,
        };

        // Helper function untuk handle 401
        const handleUnauthorized = (res: Response) => {
          if (res.status === 401) {
            localStorage.removeItem("token");
            navigate("/login");
            return false;
          }
          return true;
        };

        // Helper function untuk safe fetch dengan error handling
        const safeFetch = async (url: string, defaultValue: any = []) => {
          try {
            const res = await fetch(url, fetchOptions);
            if (!handleUnauthorized(res)) return defaultValue;
            if (!res.ok) {
              console.error(`Error fetching ${url}:`, res.status, res.statusText);
              return defaultValue;
            }
            const data = await res.json();
            return data;
          } catch (err) {
            console.error(`Exception fetching ${url}:`, err);
            return defaultValue;
          }
        };

        // Fetch Total Siswa
        const siswaData = await safeFetch("http://localhost:5000/api/siswa", []);
        console.log('Siswa Data:', siswaData);
        
        // Fetch DUDI Partner
        const dudiData = await safeFetch("http://localhost:5000/api/dudi", []);
        console.log('DUDI Data:', dudiData);
        
        // Fetch Magang Aktif
        const magangAktifData = await safeFetch("http://localhost:5000/api/magang?status=berlangsung", []);
        console.log('Magang Aktif Data:', magangAktifData);
        
        // Fetch Logbook Hari Ini
        const today = new Date().toISOString().split('T')[0];
        const logbookTodayData = await safeFetch(`http://localhost:5000/api/logbook?tanggal=${today}`, []);
        console.log('Logbook Today Data:', logbookTodayData);
        
        // Set stats dengan validasi
        setStats({
          students: Array.isArray(siswaData) ? siswaData.length : 0,
          dudi: Array.isArray(dudiData) ? dudiData.length : 0,
          interns: Array.isArray(magangAktifData) ? magangAktifData.length : 0,
          logbooks: Array.isArray(logbookTodayData) ? logbookTodayData.length : 0,
        });

        // Fetch Magang Terbaru (limit 2)
        const magangTerbaruData = await safeFetch("http://localhost:5000/api/magang?status=berlangsung&limit=2", []);
        console.log('Magang Terbaru Data:', magangTerbaruData);
        setInternships(Array.isArray(magangTerbaruData) ? magangTerbaruData : []);

        // Fetch DUDI Aktif (limit 3)
        const dudiAktifData = await safeFetch("http://localhost:5000/api/dudi?limit=3", []);
        console.log('DUDI Aktif Data:', dudiAktifData);
        
        // Transform DUDI data
        const transformedDudi = Array.isArray(dudiAktifData) 
          ? dudiAktifData.map((d: any) => ({
              id: d.id,
              name: d.nama_perusahaan || d.name || 'Unknown',
              address: d.alamat || d.address || '-',
              phone: d.telepon || d.phone || '-',
              studentCount: d.studentCount || 0
            }))
          : [];
        setDudiList(transformedDudi);

        // Fetch Logbook Terbaru (limit 3)
        const logbookTerbaruData = await safeFetch("http://localhost:5000/api/logbook?sortBy=terbaru&limit=3", []);
        console.log('Logbook Terbaru Data:', logbookTerbaruData);
        setLogbooks(Array.isArray(logbookTerbaruData) ? logbookTerbaruData : []);

        setLoading(false);
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Terjadi kesalahan saat memuat data");
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    if (showUserMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showUserMenu]);

  const handleMenuClick = (menuKey: string) => {
    setActiveMenu(menuKey);
    
    if (menuKey === "dashboard") {
      navigate("/admin-dashboard");
    } else if (menuKey === "dudi") {
      navigate("/admin-dudi");
    } else if (menuKey === "users") {
      navigate("/admin-manajemen");
    } else if (menuKey === "settings") {
      navigate("/admin-pengaturan");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <FaSchool className="logo" />
          <div>
            <h2>SIMMAS</h2>
            <p>Panel Admin</p>
          </div>
        </div>

        <nav className="menu">
          {[
            { key: "dashboard", icon: <FaChalkboardTeacher />, title: "Dashboard", desc: "Ringkasan sistem" },
            { key: "dudi", icon: <FaBuilding />, title: "DUDI", desc: "Manajemen DUDI" },
            { key: "users", icon: <FaUsers />, title: "Pengguna", desc: "Manajemen user" },
            { key: "settings", icon: <FaCog />, title: "Pengaturan", desc: "Konfigurasi sistem" },
          ].map((item) => (
            <div
              key={item.key}
              className={`menu-item ${activeMenu === item.key ? "active" : ""}`}
              onClick={() => handleMenuClick(item.key)}
            >
              {item.icon}
              <div>
                <b>{item.title}</b>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <FaSchool />
          <div>
            <b>SMK Negeri 1 Jenangan</b>
            <p>Sistem Pelaporan v1.0</p>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h2>SMK Negeri 1 Jenangan</h2>
            <p>Sistem Manajemen Magang Siswa</p>
          </div>
          
          <div className="user-info-wrapper" ref={userMenuRef}>
            <div 
              className="user-info"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <FaUsers className="icon" />
              <div>
                <b>Admin Sistem</b>
                <p>Admin</p>
              </div>
            </div>

            {showUserMenu && (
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
          <h2>Dashboard</h2>
          <p>Selamat datang di sistem pelaporan magang siswa SMK Negeri 1 Jenangan</p>

          {error && (
            <div style={{ 
              padding: '1rem', 
              backgroundColor: '#fee', 
              color: '#c00', 
              borderRadius: '8px',
              marginBottom: '1rem' 
            }}>
              {error}
            </div>
          )}

          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>
          ) : (
            <>
              <div className="cards">
                <div className="card">
                  <h4>Total Siswa</h4>
                  <FaUsers className="icon-right" />
                  <p className="value">{stats.students}</p>
                  <small>Seluruh siswa terdaftar</small>
                </div>
                <div className="card">
                  <h4>DUDI Partner</h4>
                  <FaBuilding className="icon-right" />
                  <p className="value">{stats.dudi}</p>
                  <small>Perusahaan mitra</small>
                </div>
                <div className="card">
                  <h4>Siswa Magang</h4>
                  <FaSchool className="icon-right" />
                  <p className="value">{stats.interns}</p>
                  <small>Sedang aktif magang</small>
                </div>
                <div className="card">
                  <h4>Logbook Hari Ini</h4>
                  <FaBook className="icon-right" />
                  <p className="value">{stats.logbooks}</p>
                  <small>Laporan masuk hari ini</small>
                </div>
              </div>

              <div className="panels">
                <div className="panel">
                  <h3>
                    <FaSchool /> Magang Terbaru
                  </h3>
                  {internships.length === 0 ? (
                    <p>Tidak ada data magang terbaru.</p>
                  ) : (
                    internships.map((m) => (
                      <div key={m.id} className="panel-item status-box">
                        <div className="item-top">
                          <b>{m.studentName}</b>
                          <span className="status aktif">{m.status}</span>
                        </div>
                        <p>{m.dudiName}</p>
                        <small>{m.startDate} - {m.endDate}</small>
                      </div>
                    ))
                  )}
                </div>

                <div className="panel">
                  <h3>
                    <FaBuilding /> DUDI Aktif
                  </h3>
                  {dudiList.length === 0 ? (
                    <p>Tidak ada data DUDI aktif.</p>
                  ) : (
                    dudiList.map((d) => (
                      <div key={d.id} className="panel-item">
                        <b>{d.name}</b>
                        <p>{d.address}</p>
                        <p>{d.phone}</p>
                        <span className="badge">{d.studentCount} siswa</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="panel">
                <h3>
                  <FaBook /> Logbook Terbaru
                </h3>
                {logbooks.length === 0 ? (
                  <p>Tidak ada data logbook terbaru.</p>
                ) : (
                  logbooks.map((l) => (
                    <div key={l.id} className="panel-item status-box">
                      <div className="item-top">
                        <b>{l.kegiatan}</b>
                        <span className={`status ${l.status ? l.status.toLowerCase() : ""}`}>
                          {l.status}
                        </span>
                      </div>
                      <small>{l.tanggal}</small>
                      <p className="issue">{l.kendala}</p>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;