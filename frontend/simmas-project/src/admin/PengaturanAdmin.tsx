// PengaturanAdmin.tsx
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/PengaturanAdmin.css";
import {
  FaSchool,
  FaChalkboardTeacher,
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
  FaSave,
  FaDownload,
  FaSignOutAlt,
} from "react-icons/fa";

type SchoolSettings = {
  id?: number;
  logo_url?: string;
  nama_sekolah: string;
  alamat: string;
  telepon: string;
  email: string;
  website: string;
  kepala_sekolah: string;
  npsn: string;
  created_at?: string;
  updated_at?: string;
};

const PengaturanAdmin: React.FC = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<SchoolSettings>({
    nama_sekolah: "",
    alamat: "",
    telepon: "",
    email: "",
    website: "",
    kepala_sekolah: "",
    npsn: "",
  });
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [activeMenu, setActiveMenu] = useState("settings");
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchSettings();

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);

    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    if (showUserMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showUserMenu]);

  const fetchSettings = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:5000/api/school_settings");
      if (!res.ok) throw new Error("Gagal mengambil data pengaturan");
      const data: SchoolSettings = await res.json();
      setSettings(data);
      if (data.logo_url) {
        setLogoPreview(data.logo_url);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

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
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.clear();
    navigate("/login");
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const url = URL.createObjectURL(file);
      setLogoPreview(url);
    }
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append("nama_sekolah", settings.nama_sekolah);
      formData.append("alamat", settings.alamat);
      formData.append("telepon", settings.telepon);
      formData.append("email", settings.email);
      formData.append("website", settings.website);
      formData.append("kepala_sekolah", settings.kepala_sekolah);
      formData.append("npsn", settings.npsn);

      if (logoFile) {
        formData.append("logo", logoFile);
      }

      const method = settings.id ? "PUT" : "POST";
      const url = settings.id
        ? `http://localhost:5000/api/school_settings/${settings.id}`
        : "http://localhost:5000/api/school_settings";

      const res = await fetch(url, {
        method,
        body: formData,
      });

      if (!res.ok) throw new Error("Gagal menyimpan pengaturan");

      alert("Pengaturan berhasil disimpan!");
      setIsEditing(false);
      fetchSettings();
    } catch (err: any) {
      alert(err.message || "Gagal menyimpan pengaturan");
    }
  };

  const handleDownloadPDF = async () => {
    setDownloading(true);
    try {
      const res = await fetch("http://localhost:5000/api/school_settings/download-pdf", {
        method: "GET",
      });

      if (!res.ok) throw new Error("Gagal mengunduh PDF");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Sertifikat_Magang_${new Date().toISOString().split("T")[0]}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      alert("PDF berhasil diunduh!");
    } catch (err: any) {
      alert(err.message || "Gagal mengunduh PDF");
    } finally {
      setDownloading(false);
    }
  };

  const handleChange = (field: keyof SchoolSettings, value: string) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="layout">
      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="mobile-menu-btn"
        >
          {sidebarOpen ? <FaTimes /> : <FaBars />}
        </button>
      )}

      {/* Overlay for mobile */}
      {isMobile && sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside
        className={`sidebar ${isMobile && sidebarOpen ? "sidebar-mobile-open" : ""}`}
      >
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

      {/* Main */}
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
          <h2>Pengaturan Sekolah</h2>

          {loading && <div className="loading">Loading...</div>}
          {error && <div className="error">{error}</div>}

          {!loading && !error && (
            <>
              {/* Informasi Sekolah */}
              <section className="section">
                <div className="section-header">
                  <FaCog className="section-icon" />
                  <b>Informasi Sekolah</b>
                  {!isEditing ? (
                    <button
                      className="btn-edit"
                      onClick={() => setIsEditing(true)}
                    >
                      <FaEdit />
                      Edit
                    </button>
                  ) : (
                    <button
                      className="btn-save"
                      onClick={handleSave}
                    >
                      <FaSave />
                      Simpan
                    </button>
                  )}
                </div>

                <div className="field-group">
                  <FaUpload className="field-icon" />
                  <span>Logo Sekolah</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="file-input"
                    onChange={handleLogoUpload}
                    disabled={!isEditing}
                  />
                </div>
                {logoPreview && (
                  <img
                    src={logoPreview}
                    alt="Logo Sekolah"
                    className="logo-preview"
                  />
                )}

                <div className="field-group">
                  <FaSchool className="field-icon" /> Nama Sekolah / Instansi
                  <input
                    type="text"
                    value={settings.nama_sekolah}
                    onChange={(e) => handleChange("nama_sekolah", e.target.value)}
                    className="input-field"
                    disabled={!isEditing}
                  />
                </div>

                <div className="field-group">
                  <FaMapMarkerAlt className="field-icon" /> Alamat Lengkap
                  <input
                    type="text"
                    value={settings.alamat}
                    onChange={(e) => handleChange("alamat", e.target.value)}
                    className="input-field"
                    disabled={!isEditing}
                  />
                </div>

                <div className="field-row">
                  <div className="field-col">
                    <FaPhone className="field-icon" /> Telepon
                    <input
                      type="text"
                      value={settings.telepon}
                      onChange={(e) => handleChange("telepon", e.target.value)}
                      className="input-field"
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="field-col">
                    <FaEnvelope className="field-icon" /> Email
                    <input
                      type="text"
                      value={settings.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className="input-field"
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="field-group">
                  <FaGlobe className="field-icon" /> Website
                  <input
                    type="text"
                    value={settings.website}
                    onChange={(e) => handleChange("website", e.target.value)}
                    className="input-field"
                    disabled={!isEditing}
                  />
                </div>

                <div className="field-group">
                  <FaUserTie className="field-icon" /> Kepala Sekolah
                  <input
                    type="text"
                    value={settings.kepala_sekolah}
                    onChange={(e) => handleChange("kepala_sekolah", e.target.value)}
                    className="input-field"
                    disabled={!isEditing}
                  />
                </div>

                <div className="field-group">
                  <FaHashtag className="field-icon" /> NPSN
                  <input
                    type="text"
                    value={settings.npsn}
                    onChange={(e) => handleChange("npsn", e.target.value)}
                    className="input-field"
                    disabled={!isEditing}
                  />
                </div>

                <hr className="section-divider" />
                <p className="update-info">
                  Terakhir diperbarui: {settings.updated_at ? new Date(settings.updated_at).toLocaleString() : "-"}
                </p>
              </section>

              {/* Dashboard Header */}
              <section className="section">
                <div className="section-header">
                  <FaDesktop className="section-icon" />
                  <b>Dashboard Header</b>
                </div>
                <div className="banner-blue">
                  <div className="banner-content">
                    {logoPreview && (
                      <img
                        src={logoPreview}
                        alt="Dashboard Logo"
                        className="banner-logo"
                      />
                    )}
                    <p className="banner-text">{settings.nama_sekolah}</p>
                    <b>Sistem Informasi Magang</b>
                  </div>
                </div>
              </section>

              {/* Header Raport/Sertifikat */}
              <section className="section">
                <div className="section-header">
                  <FaFileAlt className="section-icon" />
                  <b>Header Raport / Sertifikat</b>
                </div>
                <div className="preview-card">
                  {logoPreview && (
                    <img
                      src={logoPreview}
                      alt="Header Logo"
                      className="preview-logo"
                    />
                  )}
                  <div className="preview-content">
                    <b>{settings.nama_sekolah}</b>
                    <p className="preview-address">{settings.alamat}</p>
                    <p className="preview-contact">Telp: {settings.telepon} | Email: {settings.email}</p>
                    <hr className="preview-divider" />
                    <b>SERTIFIKAT MAGANG</b>
                  </div>
                </div>
              </section>

              {/* Dokumen Cetak */}
              <section className="section">
                <div className="section-header">
                  <FaPrint 
                    className="section-icon print-icon"
                    onClick={handleDownloadPDF}
                    title="Download PDF"
                  />
                  <b>Dokumen Cetak</b>
                </div>
                <div className="preview-card">
                  <div className="print-info">
                    <div className="print-text">
                      <FaUserTie /> Kepala Sekolah: {settings.kepala_sekolah}
                    </div>
                    <button
                      onClick={handleDownloadPDF}
                      disabled={downloading}
                      className={`btn-print ${downloading ? "disabled" : ""}`}
                    >
                      <FaDownload />
                      {downloading ? "Mengunduh..." : "Download PDF"}
                    </button>
                  </div>
                </div>
              </section>

              {/* Info Penggunaan */}
              <section className="info-section">
                <h3>Informasi Penggunaan:</h3>
                <p>
                  <FaCog className="info-icon" /> <b>Informasi Sekolah:</b> Penuhi data ini agar
                  informasi di card valid.
                </p>
                <p>
                  <FaPrint className="info-icon" /> <b>Dokumen Cetak:</b> Footer atau header pada
                  laporan yang dicetak.
                </p>
              </section>
            </>
          )}
        </section>
      </main>
    </div>
  );
};

export default PengaturanAdmin;