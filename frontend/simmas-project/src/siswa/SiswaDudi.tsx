import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/SiswaDudi.css";
import {
  FaSchool,
  FaBuilding,
  FaChalkboardTeacher,
  FaBook,
  FaGraduationCap,
  FaUsers,
  FaSignOutAlt,
  FaMapMarkerAlt,
  FaUser,
  FaTimes,
  FaSearch,
  FaEye,
  FaPaperPlane,
} from "react-icons/fa";

interface Siswa {
  id: number;
  nama: string;
  email: string;
}

interface SchoolSettings {
  nama_sekolah: string;
}

type Dudi = {
  id: number;
  nama_perusahaan: string;
  alamat: string;
  telepon: string;
  email: string;
  penanggung_jawab: string;
  status: "aktif" | "nonaktif" | "pending";
  created_at: string;
  updated_at: string;
  statusPendaftaran?: "belum" | "menunggu" | "diterima" | "ditolak";
};

type Notification = {
  id: number;
  message: string;
  show: boolean;
};

const SiswaDudi: React.FC = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("dudi");
  const [dudi, setDudi] = useState<Dudi[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [siswa, setSiswa] = useState<Siswa | null>(null);
  const [schoolName, setSchoolName] = useState<string | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [selectedDudi, setSelectedDudi] = useState<Dudi | null>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const cardsPerPage = 6;

  useEffect(() => {
    fetch("http://localhost:5000/api/siswa/name", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then(setSiswa)
      .catch((err) => console.error("Fetch siswa error:", err));

    fetch("http://localhost:5000/api/school-settings", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data: SchoolSettings) => setSchoolName(data.nama_sekolah))
      .catch((err) => console.error("Fetch school settings error:", err));

    fetch("http://localhost:5000/api/dudi", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) =>
        setDudi(
          data.map((item: any) => ({
            ...item,
            statusPendaftaran: "belum" as const,
          }))
        )
      )
      .catch((err) => console.error("Fetch dudi error:", err));
  }, []);

  // Close menu when clicking outside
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

  const handleLogout = () => {
    console.log("Logging out...");
    // window.location.href = '/login';
  };

  const handleDaftar = (id: number) => {
    setDudi((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, statusPendaftaran: "menunggu" }
          : item
      )
    );

    const notifId = Date.now();
    setNotification({
      id: notifId,
      message: "Pendaftaran magang berhasil dikirim!",
      show: true,
    });

    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const handleCloseModal = () => {
    setSelectedDudi(null);
  };

  const filteredDudi = dudi.filter(
    (item) =>
      item.nama_perusahaan
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) && item.status === "aktif"
  );

  const totalPages = Math.ceil(filteredDudi.length / cardsPerPage);
  const startIndex = (currentPage - 1) * cardsPerPage;
  const currentCards = filteredDudi.slice(
    startIndex,
    startIndex + cardsPerPage
  );

  const getStatusColorClass = (status?: string) => {
    switch (status) {
      case "menunggu":
        return "menunggu";
      case "diterima":
        return "diterima";
      case "ditolak":
        return "ditolak";
      default:
        return "";
    }
  };

  const getStatusText = (status?: string) => {
    switch (status) {
      case "menunggu":
        return "Menunggu";
      case "diterima":
        return "Diterima";
      case "ditolak":
        return "Ditolak";
      default:
        return "";
    }
  };

  const handleMenuClick = (menu: string) => {
    setActiveMenu(menu);
    
    // Navigasi ke halaman yang sesuai
    switch(menu) {
      case "dashboard":
        navigate("/siswa-dashboard");
        break;
      case "dudi":
        // Current page, no navigation needed
        break;
      case "jurnal":
        navigate("/siswa-jurnal");
        break;
      case "magang":
        navigate("/siswa-magang");
        break;
      default:
        break;
    }
  };

  return (
    <div className="layout">
      {/* Notification */}
      {notification && notification.show && (
        <div className="notification">
          <div>
            <div className="notification-message">
              {notification.message}
            </div>
            <div className="notification-sub">
              Menunggu verifikasi dari perusahaan
            </div>
          </div>
          <FaTimes
            className="close-icon"
            onClick={() => setNotification(null)}
          />
        </div>
      )}

      {/* Detail Modal */}
      {selectedDudi && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedDudi.nama_perusahaan}</h3>
              <FaTimes onClick={handleCloseModal} />
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <span>Alamat:</span>
                <span>{selectedDudi.alamat}</span>
              </div>
              <div className="detail-row">
                <span>Telepon:</span>
                <span>{selectedDudi.telepon}</span>
              </div>
              <div className="detail-row">
                <span>Email:</span>
                <span>{selectedDudi.email}</span>
              </div>
              <div className="detail-row">
                <span>Penanggung Jawab:</span>
                <span>{selectedDudi.penanggung_jawab}</span>
              </div>
              <div className="detail-row">
                <span>Status:</span>
                <span className={`status-tag ${selectedDudi.status}`}>
                  {selectedDudi.status}
                </span>
              </div>
              <div className="detail-row">
                <span>Created At:</span>
                <span>
                  {new Date(selectedDudi.created_at).toLocaleDateString()}
                </span>
              </div>
              <div className="detail-row">
                <span>Updated At:</span>
                <span>
                  {new Date(selectedDudi.updated_at).toLocaleDateString()}
                </span>
              </div>
            </div>
            <button className="btn-close" onClick={handleCloseModal}>
              Tutup
            </button>
          </div>
        </div>
      )}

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
            className={`menu-item ${activeMenu === "jurnal" ? "active" : ""}`}
            onClick={() => handleMenuClick("jurnal")}
          >
            <FaBook />
            <div>
              <b>Jurnal Harian</b>
              <p>Catatan harian</p>
            </div>
          </div>
          <div
            className={`menu-item ${activeMenu === "magang" ? "active" : ""}`}
            onClick={() => handleMenuClick("magang")}
          >
            <FaGraduationCap />
            <div>
              <b>Magang</b>
              <p>Aktivitas Magang</p>
            </div>
          </div>
        </nav>

        <div className="sidebar-footer">
          <FaGraduationCap />
          <div>
            <b>{schoolName || "Loading..."}</b>
            <p>Sistem Pelaporan v1.0</p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="main">
        <header className="topbar">
          <div>
            <h2>{schoolName || "Loading..."}</h2>
            <p>Sistem Manajemen Magang Siswa</p>
          </div>

          {/* User Info with Flyout Menu */}
          <div className="user-info-wrapper" ref={userMenuRef}>
            <div
              className="user-info"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <FaUsers className="icon" />
              <div>
                <b>{siswa ? siswa.nama : "Loading..."}</b>
                <p>Siswa</p>
              </div>
            </div>

            {/* Flyout Menu */}
            {showUserMenu && (
              <div className="flyout-menu">
                <div className="flyout-header">
                  <b>{siswa ? siswa.nama : "Loading..."}</b>
                  <p>{siswa ? siswa.email : "..."}</p>
                </div>
                <div className="flyout-divider"></div>
                <button className="logout-button" onClick={handleLogout}>
                  <FaSignOutAlt />
                  <b>Logout</b>
                </button>
              </div>
            )}
          </div>
        </header>

        <section className="content">
          <h2>Cari Tempat Magang</h2>

          {/* Search Section */}
          <div className="search-section">
            <div className="search-input-wrapper">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Cari perusahaan"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          {/* Cards Grid */}
          <div className="cards-grid">
            {currentCards.map((item) => (
              <div key={item.id} className="dudi-card">
                <div className="card-header">
                  <div className="logo-placeholder">
                    <FaBuilding className="logo-icon" />
                  </div>
                  <div className="card-title-wrapper">
                    <b className="card-title">{item.nama_perusahaan}</b>
                    {item.statusPendaftaran !== "belum" && (
                      <div
                        className={`status-badge ${getStatusColorClass(
                          item.statusPendaftaran
                        )}`}
                      >
                        {getStatusText(item.statusPendaftaran)}
                      </div>
                    )}
                  </div>
                </div>

                <div className="card-info">
                  <FaMapMarkerAlt className="info-icon" />
                  <span className="info-text">{item.alamat}</span>
                </div>

                <div className="card-info">
                  <FaUser className="info-icon" />
                  <span className="info-text">
                    {item.penanggung_jawab}
                  </span>
                </div>

                {/* Buttons row */}
                <div className="buttons-row">
                  <button
                    className="btn-detail"
                    onClick={() => setSelectedDudi(item)}
                  >
                    <FaEye className="btn-icon" /> Detail
                  </button>
                  <button
                    className={
                      item.statusPendaftaran === "belum" && item.status === "aktif"
                        ? "btn-daftar"
                        : "btn-disabled"
                    }
                    onClick={() => handleDaftar(item.id)}
                    disabled={
                      item.statusPendaftaran !== "belum" ||
                      item.status !== "aktif"
                    }
                  >
                    <FaPaperPlane className="btn-icon" />
                    {item.statusPendaftaran === "belum"
                      ? "Daftar"
                      : "Sudah Mendaftar"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="btn-page"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                {"<"}
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  className={
                    currentPage === i + 1
                      ? "btn-page active-page"
                      : "btn-page"
                  }
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                className="btn-page"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                {">"}
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default SiswaDudi;