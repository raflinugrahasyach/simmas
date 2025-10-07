import React, { useState, useEffect } from "react";
import {
  FaSchool,
  FaBuilding,
  FaUsers,
  FaCog,
  FaUser,
  FaEdit,
  FaUpload,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaGlobe,
  FaUserTie,
  FaHashtag,
  FaDesktop,
  FaFileAlt,
  FaPrint,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const PengaturanAdmin: React.FC = () => {
  const [schoolLogo, setSchoolLogo] = useState<string | null>(null);
  const [schoolName, setSchoolName] = useState("SMK Negeri 1 Jenangan");
  const [schoolAddress, setSchoolAddress] = useState("Jl. Merdeka No. 1, Ponorogo");
  const [schoolPhone, setSchoolPhone] = useState("0352-123456");
  const [schoolEmail, setSchoolEmail] = useState("info@smkn1jenangan.sch.id");
  const [schoolWebsite, setSchoolWebsite] = useState("www.smkn1jenangan.sch.id");
  const [headmaster, setHeadmaster] = useState("Bapak Ahmad Zulkifli, S.Pd");
  const [npsn, setNpsn] = useState("20567890");

  const [dashboardLogo, setDashboardLogo] = useState<string | null>(null);
  const [headerLogo, setHeaderLogo] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<string | null>>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setter(url);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={styles.layout}>
      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={styles.mobileMenuBtn}
        >
          {sidebarOpen ? <FaTimes /> : <FaBars />}
        </button>
      )}

      {/* Overlay for mobile */}
      {isMobile && sidebarOpen && (
        <div
          style={styles.overlay}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        style={{
          ...styles.sidebar,
          ...(isMobile
            ? {
                position: "fixed",
                left: sidebarOpen ? 0 : "-280px",
                top: 0,
                height: "100vh",
                zIndex: 1001,
                transition: "left 0.3s ease",
                boxShadow: sidebarOpen ? "2px 0 10px rgba(0,0,0,0.1)" : "none",
              }
            : {}),
        }}
      >
        <div style={styles.sidebarHeader}>
          <FaSchool style={{ fontSize: "28px", color: "#2563eb" }} />
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>SIMMAS</h2>
            <p style={{ margin: 0, fontSize: "13px", color: "#6b7280" }}>
              Panel Admin
            </p>
          </div>
        </div>

        <nav style={styles.menu}>
          <div style={styles.menuItem}>
            <FaBuilding />
            <div>
              <b>Dashboard</b>
              <p style={styles.menuDesc}>Ringkasan sistem</p>
            </div>
          </div>
          <div style={styles.menuItem}>
            <FaUsers />
            <div>
              <b>Manajemen User</b>
              <p style={styles.menuDesc}>Kelola pengguna</p>
            </div>
          </div>
          <div style={styles.menuItem}>
            <FaBuilding />
            <div>
              <b>DUDI</b>
              <p style={styles.menuDesc}>Manajemen DUDI</p>
            </div>
          </div>
          <div style={{ ...styles.menuItem, ...styles.menuItemActive }}>
            <FaCog />
            <div>
              <b>Pengaturan Sekolah</b>
              <p style={{ margin: 0, fontSize: "12px", color: "#fff" }}>
                Konfigurasi data sekolah
              </p>
            </div>
          </div>
        </nav>

        <div style={styles.sidebarFooter}>
          <FaSchool />
          <div>
            <b style={{ fontSize: "15px" }}>SMK Negeri 1 Jenangan</b>
            <p style={{ margin: 0, fontSize: "13px", color: "#6b7280" }}>
              Sistem Pelaporan v1.0
            </p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ ...styles.main, ...(isMobile ? { marginLeft: 0 } : {}) }}>
        <div style={styles.topbar}>
          <div>
            <b style={{ fontSize: isMobile ? "16px" : "18px" }}>SMK Negeri 1 Jenangan</b>
            <p style={{ margin: 0, fontSize: isMobile ? "13px" : "15px", color: "#6b7280" }}>
              Sistem Manajemen Magang Siswa
            </p>
          </div>
          <div style={styles.userInfo}>
            <FaUser />
            <div>
              <b style={{ fontSize: isMobile ? "14px" : "16px" }}>Admin Sistem</b>
              <p style={styles.userDesc}>Admin</p>
            </div>
          </div>
        </div>

        <div style={{ ...styles.content, ...(isMobile ? { padding: "1rem" } : {}) }}>
          <h2 style={{ marginBottom: "1.5rem", fontSize: isMobile ? "1.5rem" : "2rem" }}>
            Pengaturan Sekolah
          </h2>

          {/* Informasi Sekolah */}
          <section style={styles.section}>
            <div style={styles.sectionHeader}>
              <FaCog style={{ color: "#2563eb" }} />
              <b>Informasi Sekolah</b>
              <button style={{ ...styles.btnEdit, ...(isMobile ? { fontSize: "12px", padding: "6px 12px" } : {}) }}>
                <FaEdit style={{ marginRight: "6px" }} />
                Edit
              </button>
            </div>
            <div style={styles.fieldGroup}>
              <FaUpload style={styles.iconBlue} />
              <span>Logo Sekolah</span>
              <input
                type="file"
                style={styles.fileInput}
                onChange={(e) => handleFileUpload(e, setSchoolLogo)}
              />
            </div>
            {schoolLogo && (
              <img src={schoolLogo} alt="Logo Sekolah" style={{ width: "100px", marginTop: "10px" }} />
            )}
            <div style={styles.fieldGroup}>
              <FaSchool style={styles.iconBlue} /> Nama Sekolah / Instansi
              <input
                type="text"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                style={styles.input}
              />
            </div>
            <div style={styles.fieldGroup}>
              <FaMapMarkerAlt style={styles.iconBlue} /> Alamat Lengkap
              <input
                type="text"
                value={schoolAddress}
                onChange={(e) => setSchoolAddress(e.target.value)}
                style={styles.input}
              />
            </div>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: isMobile ? "100%" : "200px" }}>
                <FaPhone style={styles.iconBlue} /> Telepon
                <input
                  type="text"
                  value={schoolPhone}
                  onChange={(e) => setSchoolPhone(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={{ flex: 1, minWidth: isMobile ? "100%" : "200px" }}>
                <FaEnvelope style={styles.iconBlue} /> Email
                <input
                  type="text"
                  value={schoolEmail}
                  onChange={(e) => setSchoolEmail(e.target.value)}
                  style={styles.input}
                />
              </div>
            </div>
            <div style={styles.fieldGroup}>
              <FaGlobe style={styles.iconBlue} /> Website
              <input
                type="text"
                value={schoolWebsite}
                onChange={(e) => setSchoolWebsite(e.target.value)}
                style={styles.input}
              />
            </div>
            <div style={styles.fieldGroup}>
              <FaUserTie style={styles.iconBlue} /> Kepala Sekolah
              <input
                type="text"
                value={headmaster}
                onChange={(e) => setHeadmaster(e.target.value)}
                style={styles.input}
              />
            </div>
            <div style={styles.fieldGroup}>
              <FaHashtag style={styles.iconBlue} /> NPSN
              <input
                type="text"
                value={npsn}
                onChange={(e) => setNpsn(e.target.value)}
                style={styles.input}
              />
            </div>
            <hr />
            <p style={{ fontSize: "13px", color: "#6b7280" }}>
              Terakhir diperbarui: {new Date().toLocaleString()}
            </p>
          </section>

          {/* Dashboard Header */}
          <section style={styles.section}>
            <div style={styles.sectionHeader}>
              <FaDesktop style={{ color: "#2563eb" }} />
              <b>Dashboard Header</b>
            </div>
            <div style={styles.bannerBlue}>
              <input
                type="file"
                onChange={(e) => handleFileUpload(e, setDashboardLogo)}
                style={styles.fileInput}
              />
              <div>
                {dashboardLogo && (
                  <img src={dashboardLogo} alt="Dashboard Logo" style={{ width: "80px", margin: "10px auto" }} />
                )}
                <p style={{ margin: "6px 0 0 0" }}>{schoolName}</p>
                <b>Sistem Informasi Magang</b>
              </div>
            </div>
          </section>

          {/* Header Raport/Sertifikat */}
          <section style={styles.section}>
            <div style={styles.sectionHeader}>
              <FaFileAlt style={{ color: "#2563eb" }} />
              <b>Header Raport / Sertifikat</b>
            </div>
            <div style={styles.card}>
              <input
                type="file"
                onChange={(e) => handleFileUpload(e, setHeaderLogo)}
                style={styles.fileInput}
              />
              {headerLogo && <img src={headerLogo} alt="Header Logo" style={{ width: "80px", margin: "10px auto", display: "block" }} />}
              <div style={{ textAlign: "center" }}>
                <b>{schoolName}</b>
                <p style={{ margin: "5px 0", fontSize: isMobile ? "12px" : "14px" }}>{schoolAddress}</p>
                <p style={{ margin: "5px 0", fontSize: isMobile ? "11px" : "13px" }}>
                  Telp: {schoolPhone} | Email: {schoolEmail}
                </p>
                <hr />
                <b>SERTIFIKAT MAGANG</b>
              </div>
            </div>
          </section>

          {/* Dokumen Cetak */}
          <section style={styles.section}>
            <div style={styles.sectionHeader}>
              <FaPrint style={{ color: "purple" }} />
              <b>Dokumen Cetak</b>
            </div>
            <div style={styles.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
                <div style={{ fontSize: isMobile ? "13px" : "15px" }}>
                  <FaUserTie /> Kepala Sekolah: {headmaster}
                </div>
                <button onClick={handlePrint} style={{ ...styles.btnPrint, ...(isMobile ? { fontSize: "12px", padding: "6px 12px" } : {}) }}>
                  <FaPrint style={{ marginRight: "6px" }} />
                  Cetak PDF
                </button>
              </div>
            </div>
          </section>

          {/* Info Penggunaan */}
          <section style={styles.infoBlue}>
            <h3 style={{ fontSize: isMobile ? "16px" : "18px" }}>Informasi Penggunaan:</h3>
            <p style={{ fontSize: isMobile ? "13px" : "15px" }}>
              <FaCog style={styles.iconBlue} /> <b>Informasi Sekolah:</b> Penuhi
              data ini agar informasi di card valid.
            </p>
            <p style={{ fontSize: isMobile ? "13px" : "15px" }}>
              <FaPrint style={styles.iconBlue} /> <b>Dokumen Cetak:</b> Footer
              atau header pada laporan yang dicetak.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  layout: { 
    display: "flex", 
    minHeight: "100vh", 
    height: "100vh",
    width: "100vw", 
    background: "#f3f4f6",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: "hidden",
  },
  sidebar: {
    width: "260px",
    minWidth: "260px",
    background: "#fff",
    borderRight: "1px solid #e5e7eb",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "1.2rem",
    flexShrink: 0,
    overflowY: "auto",
    height: "100vh",
  },
  sidebarHeader: { 
    display: "flex", 
    gap: "0.8rem", 
    alignItems: "center",
  },
  menu: { 
    flex: 1, 
    marginTop: "1rem",
    overflowY: "auto",
  },
  menuItem: {
    display: "flex",
    gap: "0.8rem",
    alignItems: "center",
    padding: "0.8rem",
    borderRadius: "8px",
    marginBottom: "0.6rem",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  menuItemActive: { 
    background: "linear-gradient(90deg, #2563eb, #3b82f6)", 
    color: "#fff",
  },
  menuDesc: { 
    margin: 0, 
    fontSize: "13px", 
    color: "#6b7280",
  },
  sidebarFooter: {
    background: "#f3f4f6",
    padding: "1rem",
    borderRadius: "8px",
    fontSize: "14px",
    display: "flex",
    gap: "0.8rem",
    marginTop: "1rem",
  },
  main: { 
    flex: 1, 
    display: "flex", 
    flexDirection: "column", 
    minWidth: 0, 
    overflow: "hidden",
    height: "100vh",
    width: "100%",
  },
  topbar: {
    background: "#fff",
    padding: "1rem 2rem",
    borderBottom: "1px solid #e5e7eb",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "1rem",
    flexShrink: 0,
  },
  userInfo: { 
    display: "flex", 
    gap: "0.6rem", 
    alignItems: "center",
  },
  userDesc: { 
    margin: 0, 
    fontSize: "13px", 
    color: "#6b7280",
  },
  content: { 
    padding: "2rem", 
    overflowY: "auto", 
    overflowX: "hidden", 
    flex: 1,
    height: "100%",
  },
  section: {
    background: "#fff",
    borderRadius: "12px",
    padding: "1.5rem",
    border: "1px solid #e5e7eb",
    marginBottom: "2rem",
    maxWidth: "100%",
  },
  sectionHeader: { 
    display: "flex", 
    alignItems: "center", 
    gap: "0.8rem", 
    marginBottom: "1rem", 
    flexWrap: "wrap",
  },
  btnEdit: {
    marginLeft: "auto",
    background: "linear-gradient(90deg, #2563eb, #3b82f6)",
    color: "#fff",
    border: "none",
    padding: "8px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    fontSize: "14px",
    transition: "transform 0.2s",
  },
  btnPrint: {
    background: "linear-gradient(90deg, purple, #a855f7)",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    fontSize: "14px",
    transition: "transform 0.2s",
  },
  fieldGroup: { 
    marginBottom: "1rem",
  },
  input: {
    display: "block",
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    marginTop: "6px",
    fontSize: "14px",
    boxSizing: "border-box",
  },
  card: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    padding: "1rem",
    marginTop: "1rem",
    maxWidth: "100%",
  },
  bannerBlue: {
    background: "#2563eb",
    color: "#fff",
    padding: "1rem",
    borderRadius: "8px",
    textAlign: "center",
  },
  iconBlue: { 
    color: "#2563eb", 
    marginRight: "6px",
  },
  fileInput: { 
    display: "block", 
    marginTop: "6px",
    fontSize: "14px",
  },
  infoBlue: {
    background: "#eff6ff",
    borderRadius: "12px",
    padding: "1.5rem",
    border: "1px solid #dbeafe",
    marginBottom: "2rem",
  },
  mobileMenuBtn: {
    position: "fixed",
    top: "1rem",
    left: "1rem",
    zIndex: 1002,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "0.7rem",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
  },
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0, 0, 0, 0.5)",
    zIndex: 1000,
  },
};

export default PengaturanAdmin;