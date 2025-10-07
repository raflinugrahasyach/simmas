import React, { useState, useEffect } from "react";
import {
  FaSchool,
  FaBuilding,
  FaUsers,
  FaUser,
  FaCalculator,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
  FaChalkboardTeacher,
  FaGraduationCap,
  FaBook,
  FaSignOutAlt,
} from "react-icons/fa";

type Dudi = {
  id: number;
  nama_perusahaan: string;
  alamat: string;
  email: string;
  telepon: string;
  penanggung_jawab: string;
  status: string;
};

type Magang = {
  id: number;
  dudi_id: number;
  status: string;
};

type SchoolSettings = {
  nama_sekolah: string;
};

const GuruDudi: React.FC = () => {
  const [dudi, setDudi] = useState<Dudi[]>([]);
  const [magang, setMagang] = useState<Magang[]>([]);
  const [schoolName, setSchoolName] = useState("SMK Negeri 1 Jenangan");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFlyout, setShowFlyout] = useState(false);
  const [activeMenu, setActiveMenu] = useState("dudi");
  const rowsPerPage = 5;

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch DUDI data
        const dudiRes = await fetch("http://localhost:5000/api/dudi");
        if (dudiRes.ok) {
          const dudiData = await dudiRes.json();
          setDudi(dudiData);
        }

        // Fetch Magang data
        const magangRes = await fetch("http://localhost:5000/api/magang");
        if (magangRes.ok) {
          const magangData = await magangRes.json();
          setMagang(magangData);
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

  // Hitung statistik
  const totalDudiAktif = dudi.filter((d) => d.status.toLowerCase() === "aktif").length;
  const totalSiswaMagang = magang.filter((m) => m.status.toLowerCase() === "berlangsung").length;

  // Hitung total siswa per DUDI
  const dudiWithSiswaCount = dudi.map((d) => ({
    ...d,
    total_siswa: magang.filter(
      (m) => m.dudi_id === d.id && m.status.toLowerCase() === "berlangsung"
    ).length,
  }));

  const rataRataSiswa =
    dudiWithSiswaCount.length > 0
      ? Math.round(
          dudiWithSiswaCount.reduce((acc, d) => acc + d.total_siswa, 0) /
            dudiWithSiswaCount.length
        )
      : 0;

  // Pagination logic
  const totalPages = Math.ceil(dudiWithSiswaCount.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentRows = dudiWithSiswaCount.slice(startIndex, startIndex + rowsPerPage);

  const handleLogout = () => {
    console.log("Logging out...");
  };

  const handleMenuClick = (menu: string) => {
    setActiveMenu(menu);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "aktif":
        return "#16a34a";
      case "nonaktif":
        return "#dc2626";
      case "pending":
        return "#f59e0b";
      default:
        return "#6b7280";
    }
  };

  return (
    <div style={styles.layout}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <FaSchool style={{ fontSize: "32px", color: "#2563eb" }} />
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>SIMMAS</h2>
            <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
              Panel Guru
            </p>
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
            <FaChalkboardTeacher style={{ fontSize: "20px", marginTop: "2px" }} />
            <div>
              <b>Dashboard</b>
              <p style={{ fontSize: "12px", margin: 0 }}>Ringkasan sistem</p>
            </div>
          </div>
          <div
            style={{
              ...styles.menuItem,
              ...(activeMenu === "dudi" ? styles.menuItemActive : {}),
            }}
            onClick={() => handleMenuClick("dudi")}
          >
            <FaBuilding style={{ fontSize: "20px", marginTop: "2px" }} />
            <div>
              <b>DUDI</b>
              <p style={{ fontSize: "12px", margin: 0 }}>Manajemen DUDI</p>
            </div>
          </div>
          <div
            style={{
              ...styles.menuItem,
              ...(activeMenu === "magang" ? styles.menuItemActive : {}),
            }}
            onClick={() => handleMenuClick("magang")}
          >
            <FaGraduationCap style={{ fontSize: "20px", marginTop: "2px" }} />
            <div>
              <b>Magang</b>
              <p style={{ fontSize: "12px", margin: 0 }}>Data Siswa Magang</p>
            </div>
          </div>
          <div
            style={{
              ...styles.menuItem,
              ...(activeMenu === "jurnal" ? styles.menuItemActive : {}),
            }}
            onClick={() => handleMenuClick("jurnal")}
          >
            <FaBook style={{ fontSize: "20px", marginTop: "2px" }} />
            <div>
              <b>Jurnal Harian</b>
              <p style={{ fontSize: "12px", margin: 0 }}>Catatan Harian</p>
            </div>
          </div>
        </nav>

        <div style={styles.sidebarFooter}>
          <FaSchool style={{ fontSize: "24px", color: "#2563eb" }} />
          <div>
            <b style={{ fontSize: "14px" }}>{schoolName}</b>
            <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
              Sistem Pelaporan v1.0
            </p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={styles.main}>
        <div style={styles.topbar}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>{schoolName}</h2>
            <p style={{ margin: 0, fontSize: "14px", color: "#6b7280" }}>
              Sistem Manajemen Magang Siswa
            </p>
          </div>
          
          <div style={{ position: "relative" }}>
            <div
              style={styles.userInfo}
              onClick={() => setShowFlyout(!showFlyout)}
            >
              <FaUsers style={{ fontSize: "20px" }} />
              <div>
                <b>Guru Pembimbing</b>
                <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                  Guru
                </p>
              </div>
            </div>

            {showFlyout && (
              <div style={styles.flyoutMenu}>
                <div style={{ padding: "12px", borderBottom: "1px solid #e5e7eb" }}>
                  <b>Guru Pembimbing</b>
                  <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                    guru@{schoolName.toLowerCase().replace(/\s+/g, "")}.sch.id
                  </p>
                </div>
                <button style={styles.logoutButton} onClick={handleLogout}>
                  <FaSignOutAlt />
                  <span style={{ marginLeft: "8px" }}>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div style={styles.content}>
          <h2>Manajemen DUDI</h2>
          <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
            Kelola data Dunia Usaha dan Dunia Industri
          </p>

          {/* Statistik cards */}
          <div style={styles.cards}>
            <div style={styles.card}>
              <h4 style={{ margin: 0, fontSize: "14px", fontWeight: "normal" }}>
                Total DUDI Aktif
              </h4>
              <FaBuilding style={styles.iconRight} />
              <div style={styles.value}>{totalDudiAktif}</div>
              <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                Perusahaan mitra aktif
              </p>
            </div>
            <div style={styles.card}>
              <h4 style={{ margin: 0, fontSize: "14px", fontWeight: "normal" }}>
                Total Siswa Magang
              </h4>
              <FaUsers style={styles.iconRight} />
              <div style={styles.value}>{totalSiswaMagang}</div>
              <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                Siswa magang aktif
              </p>
            </div>
            <div style={styles.card}>
              <h4 style={{ margin: 0, fontSize: "14px", fontWeight: "normal" }}>
                Rata-rata Siswa
              </h4>
              <FaCalculator style={styles.iconRight} />
              <div style={styles.value}>{rataRataSiswa}</div>
              <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                Per perusahaan
              </p>
            </div>
          </div>

          {/* Tabel Daftar DUDI */}
          <div style={styles.panel}>
            <div style={styles.panelHeader}>
              <FaBuilding style={{ marginRight: "8px" }} />
              <b>Daftar DUDI</b>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={{ ...styles.th, width: "50px", textAlign: "center" }}>No</th>
                    <th style={styles.th}>Perusahaan</th>
                    <th style={styles.th}>Kontak</th>
                    <th style={styles.th}>Penanggung Jawab</th>
                    <th style={{ ...styles.th, textAlign: "center" }}>Status</th>
                    <th style={{ ...styles.th, textAlign: "center" }}>Siswa Magang</th>
                  </tr>
                </thead>
                <tbody>
                  {currentRows.length > 0 ? (
                    currentRows.map((item, index) => (
                      <tr key={item.id} style={styles.tr}>
                        <td style={{ ...styles.td, textAlign: "center", fontWeight: "bold", color: "#6b7280" }}>
                          {startIndex + index + 1}
                        </td>
                        <td style={styles.td}>
                          <b style={{ display: "block", marginBottom: "4px" }}>
                            {item.nama_perusahaan}
                          </b>
                          <p
                            style={{
                              margin: 0,
                              fontSize: "12px",
                              color: "#6b7280",
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                            }}
                          >
                            <FaMapMarkerAlt /> {item.alamat}
                          </p>
                        </td>
                        <td style={styles.td}>
                          <p
                            style={{
                              margin: "0 0 4px 0",
                              fontSize: "12px",
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                            }}
                          >
                            <FaEnvelope /> {item.email}
                          </p>
                          <p
                            style={{
                              margin: 0,
                              fontSize: "12px",
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                            }}
                          >
                            <FaPhone /> {item.telepon}
                          </p>
                        </td>
                        <td style={styles.td}>
                          <span
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                            }}
                          >
                            <FaUser /> {item.penanggung_jawab}
                          </span>
                        </td>
                        <td style={{ ...styles.td, textAlign: "center" }}>
                          <span
                            style={{
                              ...styles.status,
                              background: getStatusColor(item.status),
                              color: "#fff",
                            }}
                          >
                            {item.status.charAt(0).toUpperCase() +
                              item.status.slice(1)}
                          </span>
                        </td>
                        <td style={{ ...styles.td, textAlign: "center" }}>
                          <b style={{ fontSize: "18px", color: "#2563eb" }}>
                            {item.total_siswa}
                          </b>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={6}
                        style={{
                          ...styles.td,
                          textAlign: "center",
                          color: "#9ca3af",
                          fontStyle: "italic",
                          padding: "2rem",
                        }}
                      >
                        Belum ada data DUDI
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div style={styles.pagination}>
              <button
                style={{
                  ...styles.btnPage,
                  opacity: currentPage === 1 ? 0.5 : 1,
                  cursor: currentPage === 1 ? "not-allowed" : "pointer",
                }}
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                {"<"}
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  style={{
                    ...styles.btnPage,
                    ...(currentPage === i + 1 ? styles.activePage : {}),
                  }}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                style={{
                  ...styles.btnPage,
                  opacity: currentPage === totalPages ? 0.5 : 1,
                  cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                }}
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                {">"}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    width: "100vw",
    background: "#f3f4f6",
    fontFamily: '"Segoe UI", sans-serif',
    overflow: "hidden",
  },
  sidebar: {
    width: "260px",
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "1rem",
    borderRight: "1px solid #e5e7eb",
  },
  sidebarHeader: {
    display: "flex",
    gap: "0.8rem",
    alignItems: "center",
    marginBottom: "1.5rem",
  },
  menu: {
    flex: 1,
  },
  menuItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.6rem",
    padding: "0.8rem",
    borderRadius: "8px",
    marginBottom: "0.5rem",
    cursor: "pointer",
    transition: "0.2s",
    background: "transparent",
  },
  menuItemActive: {
    background: "linear-gradient(90deg, #2563eb, #3b82f6)",
    color: "#fff",
  },
  sidebarFooter: {
    display: "flex",
    alignItems: "center",
    gap: "0.6rem",
    background: "#f3f4f6",
    borderRadius: "8px",
    padding: "0.8rem",
  },
  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflow: "auto",
  },
  topbar: {
    background: "#fff",
    display: "flex",
    justifyContent: "space-between",
    padding: "1rem 2rem",
    borderBottom: "1px solid #e5e7eb",
    alignItems: "center",
  },
  userInfo: {
    display: "flex",
    gap: "0.6rem",
    alignItems: "center",
    cursor: "pointer",
    padding: "8px",
    borderRadius: "8px",
    transition: "0.2s",
  },
  flyoutMenu: {
    position: "absolute",
    top: "100%",
    right: 0,
    marginTop: "8px",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    minWidth: "200px",
    zIndex: 1000,
  },
  logoutButton: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "12px",
    border: "none",
    background: "transparent",
    color: "#dc2626",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
    transition: "0.2s",
  },
  content: {
    padding: "2rem",
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "1rem",
    margin: "1rem 0",
  },
  card: {
    background: "#fff",
    padding: "1rem",
    borderRadius: "12px",
    position: "relative",
  },
  value: {
    fontSize: "28px",
    fontWeight: "bold",
    margin: "8px 0",
    color: "#1f2937",
  },
  iconRight: {
    position: "absolute",
    top: "1rem",
    right: "1rem",
    fontSize: "24px",
    color: "#9ca3af",
  },
  panel: {
    background: "#fff",
    borderRadius: "12px",
    padding: "1rem",
    marginTop: "1rem",
  },
  panelHeader: {
    display: "flex",
    alignItems: "center",
    marginBottom: "1rem",
    fontSize: "16px",
    fontWeight: "bold",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "14px",
  },
  th: {
    textAlign: "left",
    padding: "12px",
    borderBottom: "2px solid #e5e7eb",
    fontWeight: "bold",
    color: "#374151",
    background: "#f9fafb",
  },
  tr: {
    borderBottom: "1px solid #f3f4f6",
    transition: "background 0.2s",
  },
  td: {
    padding: "12px",
    verticalAlign: "middle",
  },
  status: {
    padding: "4px 12px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "bold",
    display: "inline-block",
  },
  pagination: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "8px",
    marginTop: "1rem",
    paddingTop: "1rem",
    borderTop: "1px solid #e5e7eb",
  },
  btnPage: {
    padding: "8px 12px",
    border: "1px solid #e5e7eb",
    background: "#fff",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    transition: "0.2s",
    minWidth: "36px",
  },
  activePage: {
    background: "#2563eb",
    color: "#fff",
    border: "1px solid #2563eb",
  },
};

export default GuruDudi;