import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBuilding,
  FaUsers,
  FaSchool,
  FaBook,
  FaChalkboardTeacher,
  FaGraduationCap,
  FaSignOutAlt,
} from "react-icons/fa";

interface DashboardStats {
  totalStudents: number;
  totalDudi: number;
  activeInterns: number;
  todayLogbooks: number;
}

interface Internship {
  id: number;
  nama_siswa: string;
  nama_dudi: string;
  tanggal_mulai: string;
  tanggal_selesai: string;
  status: string;
}

interface Dudi {
  id: number;
  nama_dudi: string;
  alamat: string;
  no_telepon: string;
  jumlah_siswa?: number;
}

interface Logbook {
  id: number;
  kegiatan: string;
  tanggal: string;
  kendala: string;
  status: string;
}

interface SchoolSettings {
  nama_sekolah: string;
}

const GuruDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats>({
    totalStudents: 0,
    totalDudi: 0,
    activeInterns: 0,
    todayLogbooks: 0,
  });

  const [internships, setInternships] = useState<Internship[]>([]);
  const [dudiList, setDudiList] = useState<Dudi[]>([]);
  const [logbooks, setLogbooks] = useState<Logbook[]>([]);
  const [schoolName, setSchoolName] = useState("SMK Negeri 1 Jenangan");
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [showFlyout, setShowFlyout] = useState(false);
  
  const userMenuRef = useRef<HTMLDivElement>(null);

  const handleMenuClick = (menu: string) => {
    setActiveMenu(menu);
    
    // Navigasi ke halaman yang sesuai
    switch(menu) {
      case "dashboard":
        navigate("/guru-dashboard");
        break;
      case "dudi":
        navigate("/guru-dudi");
        break;
      case "magang":
        navigate("/guru-magang");
        break;
      case "jurnal":
        navigate("/guru-jurnal");
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Total Siswa
        const siswaRes = await fetch("http://localhost:5000/api/siswa");
        if (siswaRes.ok) {
          const siswaData = await siswaRes.json();
          setStats(prev => ({ ...prev, totalStudents: siswaData.length }));
        }

        // Fetch Total DUDI
        const dudiRes = await fetch("http://localhost:5000/api/dudi");
        if (dudiRes.ok) {
          const dudiData = await dudiRes.json();
          setStats(prev => ({ ...prev, totalDudi: dudiData.length }));
        }

        // Fetch Siswa Magang Aktif (status = 'Berlangsung')
        const magangRes = await fetch("http://localhost:5000/api/magang");
        if (magangRes.ok) {
          const magangData = await magangRes.json();
          const activeMagang = magangData.filter(
            (m: Internship) => m.status.toLowerCase() === 'berlangsung'
          );
          setStats(prev => ({ ...prev, activeInterns: activeMagang.length }));
          
          // Ambil 2 data terbaru untuk ditampilkan
          setInternships(activeMagang.slice(0, 2));
        }

        // Fetch Logbook Hari Ini
        const today = new Date().toISOString().split('T')[0];
        const logbookRes = await fetch("http://localhost:5000/api/logbook");
        if (logbookRes.ok) {
          const logbookData = await logbookRes.json();
          const todayLogbooks = logbookData.filter(
            (l: Logbook) => l.tanggal === today
          );
          setStats(prev => ({ ...prev, todayLogbooks: todayLogbooks.length }));
          
          // Ambil 3 data terbaru untuk ditampilkan
          const sortedLogbooks = logbookData.sort(
            (a: Logbook, b: Logbook) => 
              new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime()
          );
          setLogbooks(sortedLogbooks.slice(0, 3));
        }

        // Fetch DUDI Aktif (3 terbaru)
        const dudiActiveRes = await fetch("http://localhost:5000/api/dudi");
        if (dudiActiveRes.ok) {
          const dudiActiveData = await dudiActiveRes.json();
          setDudiList(dudiActiveData.slice(0, 3));
        }

        // Fetch School Settings
        const schoolRes = await fetch("http://localhost:5000/api/school_settings");
        if (schoolRes.ok) {
          const schoolData: SchoolSettings = await schoolRes.json();
          if (schoolData.nama_sekolah) {
            setSchoolName(schoolData.nama_sekolah);
          }
        }
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    fetchData();
  }, []);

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
    localStorage.removeItem("token");
    sessionStorage.clear();
    navigate("/login");
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div style={styles.layout}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <FaSchool style={{ fontSize: '32px', color: '#2563eb' }} />
          <div>
            <h2 style={{ margin: 0, fontSize: '20px' }}>SIMMAS</h2>
            <p style={{ margin: 0, fontSize: '12px', color: '#6b7280' }}>Panel Guru</p>
          </div>
        </div>

        <nav style={styles.menu}>
          <div
            style={{
              ...styles.menuItem,
              ...(activeMenu === "dashboard" ? styles.menuItemActive : {}),
            }}
            onClick={() => handleMenuClick("dashboard")}
          >
            <FaChalkboardTeacher style={{ fontSize: '20px', marginTop: '2px' }} />
            <div>
              <b>Dashboard</b>
              <p style={{ fontSize: '12px', margin: 0 }}>Ringkasan sistem</p>
            </div>
          </div>
          <div
            style={{
              ...styles.menuItem,
              ...(activeMenu === "dudi" ? styles.menuItemActive : {}),
            }}
            onClick={() => handleMenuClick("dudi")}
          >
            <FaBuilding style={{ fontSize: '20px', marginTop: '2px' }} />
            <div>
              <b>DUDI</b>
              <p style={{ fontSize: '12px', margin: 0 }}>Manajemen DUDI</p>
            </div>
          </div>
          <div
            style={{
              ...styles.menuItem,
              ...(activeMenu === "magang" ? styles.menuItemActive : {}),
            }}
            onClick={() => handleMenuClick("magang")}
          >
            <FaGraduationCap style={{ fontSize: '20px', marginTop: '2px' }} />
            <div>
              <b>Magang</b>
              <p style={{ fontSize: '12px', margin: 0 }}>Data Siswa Magang</p>
            </div>
          </div>
          <div
            style={{
              ...styles.menuItem,
              ...(activeMenu === "jurnal" ? styles.menuItemActive : {}),
            }}
            onClick={() => handleMenuClick("jurnal")}
          >
            <FaBook style={{ fontSize: '20px', marginTop: '2px' }} />
            <div>
              <b>Jurnal Harian</b>
              <p style={{ fontSize: '12px', margin: 0 }}>Catatan Harian</p>
            </div>
          </div>
        </nav>

        <div style={styles.sidebarFooter}>
          <FaSchool style={{ fontSize: '24px', color: '#2563eb' }} />
          <div>
            <b style={{ fontSize: '14px' }}>{schoolName}</b>
            <p style={{ margin: 0, fontSize: '12px', color: '#6b7280' }}>
              Sistem Pelaporan v1.0
            </p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={styles.main}>
        <header style={styles.topbar}>
          <div>
            <h2 style={{ margin: 0, fontSize: '20px' }}>{schoolName}</h2>
            <p style={{ margin: 0, fontSize: '14px', color: '#6b7280' }}>
              Sistem Manajemen Magang Siswa
            </p>
          </div>
          
          {/* User Info with Flyout */}
          <div style={{ position: 'relative' }} ref={userMenuRef}>
            <div 
              style={styles.userInfo}
              onClick={() => setShowFlyout(!showFlyout)}
            >
              <FaUsers style={{ fontSize: '20px' }} />
              <div>
                <b>Guru Pembimbing</b>
                <p style={{ margin: 0, fontSize: '12px', color: '#6b7280' }}>Guru</p>
              </div>
            </div>

            {showFlyout && (
              <div style={styles.flyoutMenu}>
                <div style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>
                  <b>Profile</b>
                </div>
                <div style={{ height: '1px', background: '#e5e7eb' }}></div>
                <button style={styles.logoutButton} onClick={handleLogout}>
                  <FaSignOutAlt />
                  <span style={{ marginLeft: '8px', fontWeight: 'bold' }}>Log Out</span>
                </button>
              </div>
            )}
          </div>
        </header>

        <section style={styles.content}>
          <h2>Dashboard</h2>
          <p style={{ color: '#6b7280' }}>
            Selamat datang di sistem pelaporan magang siswa {schoolName}
          </p>

          {/* Stats cards */}
          <div style={styles.cards}>
            <div style={styles.card}>
              <h4 style={{ margin: 0 }}>Total Siswa</h4>
              <FaUsers style={styles.iconRight} />
              <p style={styles.value}>{stats.totalStudents}</p>
              <small style={{ color: '#6b7280' }}>Seluruh siswa terdaftar</small>
            </div>
            <div style={styles.card}>
              <h4 style={{ margin: 0 }}>DUDI Partner</h4>
              <FaBuilding style={styles.iconRight} />
              <p style={styles.value}>{stats.totalDudi}</p>
              <small style={{ color: '#6b7280' }}>Perusahaan mitra</small>
            </div>
            <div style={styles.card}>
              <h4 style={{ margin: 0 }}>Siswa Magang</h4>
              <FaSchool style={styles.iconRight} />
              <p style={styles.value}>{stats.activeInterns}</p>
              <small style={{ color: '#6b7280' }}>Sedang aktif magang</small>
            </div>
            <div style={styles.card}>
              <h4 style={{ margin: 0 }}>Logbook Hari Ini</h4>
              <FaBook style={styles.iconRight} />
              <p style={styles.value}>{stats.todayLogbooks}</p>
              <small style={{ color: '#6b7280' }}>Laporan masuk hari ini</small>
            </div>
          </div>

          {/* Magang terbaru + DUDI aktif */}
          <div style={styles.panels}>
            <div style={styles.panel}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FaSchool /> Magang Berlangsung
              </h3>
              {internships.length > 0 ? (
                internships.map((m) => (
                  <div key={m.id} style={styles.panelItem}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <b>{m.nama_siswa}</b>
                      <span style={{
                        ...styles.status,
                        background: '#16a34a',
                        color: '#fff'
                      }}>
                        {m.status}
                      </span>
                    </div>
                    <p style={{ margin: '4px 0', color: '#6b7280' }}>{m.nama_dudi}</p>
                    <small style={{ color: '#9ca3af' }}>
                      {formatDate(m.tanggal_mulai)} - {formatDate(m.tanggal_selesai)}
                    </small>
                  </div>
                ))
              ) : (
                <p style={{ color: '#9ca3af', fontStyle: 'italic' }}>Belum ada data magang</p>
              )}
            </div>

            <div style={styles.panel}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FaBuilding /> DUDI Aktif
              </h3>
              {dudiList.length > 0 ? (
                dudiList.map((d) => (
                  <div key={d.id} style={styles.panelItem}>
                    <b>{d.nama_dudi}</b>
                    <p style={{ margin: '4px 0', fontSize: '14px', color: '#6b7280' }}>{d.alamat}</p>
                    <p style={{ margin: '4px 0', fontSize: '14px', color: '#6b7280' }}>{d.no_telepon}</p>
                    {d.jumlah_siswa !== undefined && (
                      <span style={styles.badge}>{d.jumlah_siswa} siswa</span>
                    )}
                  </div>
                ))
              ) : (
                <p style={{ color: '#9ca3af', fontStyle: 'italic' }}>Belum ada data DUDI</p>
              )}
            </div>
          </div>

          {/* Logbook terbaru */}
          <div style={styles.panel}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaBook /> Logbook Terbaru
            </h3>
            {logbooks.length > 0 ? (
              logbooks.map((l) => (
                <div key={l.id} style={styles.panelItem}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <b>{l.kegiatan}</b>
                    <span style={{
                      ...styles.status,
                      background: l.status.toLowerCase() === 'disetujui' ? '#16a34a' : 
                                 l.status.toLowerCase() === 'pending' ? '#9ca3af' : '#dc2626',
                      color: l.status.toLowerCase() === 'pending' ? '#111' : '#fff'
                    }}>
                      {l.status}
                    </span>
                  </div>
                  <small style={{ color: '#9ca3af' }}>{formatDate(l.tanggal)}</small>
                  {l.kendala && (
                    <p style={{ margin: '8px 0 0 0', fontStyle: 'italic', color: '#f97316', fontSize: '14px' }}>
                      Kendala: {l.kendala}
                    </p>
                  )}
                </div>
              ))
            ) : (
              <p style={{ color: '#9ca3af', fontStyle: 'italic' }}>Belum ada logbook</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  layout: {
    display: 'flex',
    minHeight: '100vh',
    width: '100vw',
    background: '#f3f4f6',
    fontFamily: '"Segoe UI", sans-serif',
    overflow: 'hidden',
  },
  sidebar: {
    width: '260px',
    background: '#fff',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '1rem',
    borderRight: '1px solid #e5e7eb',
  },
  sidebarHeader: {
    display: 'flex',
    gap: '0.8rem',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  menu: {
    flex: 1,
  },
  menuItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.6rem',
    padding: '0.8rem',
    borderRadius: '8px',
    marginBottom: '0.5rem',
    cursor: 'pointer',
    transition: '0.2s',
    background: 'transparent',
  },
  menuItemActive: {
    background: 'linear-gradient(90deg, #2563eb, #3b82f6)',
    color: '#fff',
  },
  sidebarFooter: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    background: '#f3f4f6',
    borderRadius: '8px',
    padding: '0.8rem',
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'auto',
  },
  topbar: {
    background: '#fff',
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem 2rem',
    borderBottom: '1px solid #e5e7eb',
    alignItems: 'center',
  },
  userInfo: {
    display: 'flex',
    gap: '0.6rem',
    alignItems: 'center',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '8px',
    transition: '0.2s',
  },
  flyoutMenu: {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: '8px',
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    minWidth: '200px',
    zIndex: 1000,
  },
  logoutButton: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '12px',
    border: 'none',
    background: 'transparent',
    color: '#dc2626',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
    transition: '0.2s',
  },
  content: {
    padding: '2rem',
  },
  cards: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '1rem',
    margin: '1rem 0',
  },
  card: {
    background: '#fff',
    padding: '1rem',
    borderRadius: '12px',
    position: 'relative',
  },
  value: {
    fontSize: '28px',
    fontWeight: 'bold',
    margin: '8px 0',
  },
  iconRight: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    fontSize: '24px',
    color: '#9ca3af',
  },
  panels: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },
  panel: {
    background: '#fff',
    borderRadius: '12px',
    padding: '1rem',
    marginBottom: '1rem',
  },
  panelItem: {
    background: '#f3f4f6',
    borderRadius: '8px',
    padding: '0.8rem',
    marginBottom: '0.6rem',
  },
  status: {
    padding: '2px 8px',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  badge: {
    display: 'inline-block',
    background: '#2563eb',
    color: '#fff',
    borderRadius: '8px',
    padding: '2px 8px',
    fontSize: '12px',
    marginTop: '4px',
  },
};

export default GuruDashboard;