import React, { useState, useEffect } from "react";
import {
  FaSchool,
  FaBuilding,
  FaUsers,
  FaCog,
  FaUser,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaTimes,
  FaSearch,
  FaEye,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

type Dudi = {
  id: number;
  nama_perusahaan: string;
  alamat: string;
  email: string;
  telepon: string;
  penanggung_jawab: string;
  status: "aktif" | "nonaktif" | "pending";
  total_siswa: number;
  logo?: string;
  bidang?: string;
  statusPendaftaran?: "belum" | "menunggu" | "diterima" | "ditolak";
};

type Notification = {
  id: number;
  message: string;
  show: boolean;
};

const SiswaDudi: React.FC = () => {
  const [dudi, setDudi] = useState<Dudi[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchBidang, setSearchBidang] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [notification, setNotification] = useState<Notification | null>(null);
  const cardsPerPage = 6;
  const navigate = useNavigate();

  useEffect(() => {
    const dummyDudi: Dudi[] = [
      {
        id: 1,
        nama_perusahaan: "PT Maju Jaya",
        alamat: "Jl. Raya Industri No. 1, Surabaya",
        email: "majujaya@mail.com",
        telepon: "08123456789",
        penanggung_jawab: "Bapak Andi",
        status: "aktif",
        total_siswa: 5,
        bidang: "Teknologi",
        statusPendaftaran: "belum",
      },
      {
        id: 2,
        nama_perusahaan: "CV Sejahtera",
        alamat: "Jl. Melati No. 5, Surabaya",
        email: "sejahtera@mail.com",
        telepon: "0822334455",
        penanggung_jawab: "Ibu Rina",
        status: "aktif",
        total_siswa: 0,
        bidang: "Perdagangan",
        statusPendaftaran: "belum",
      },
      {
        id: 3,
        nama_perusahaan: "UD Teknologi",
        alamat: "Jl. Kenanga No. 7, Surabaya",
        email: "teknologi@mail.com",
        telepon: "08333445566",
        penanggung_jawab: "Pak Joko",
        status: "aktif",
        total_siswa: 3,
        bidang: "IT",
        statusPendaftaran: "belum",
      },
      {
        id: 4,
        nama_perusahaan: "PT Kreatif",
        alamat: "Jl. Anggrek No. 8, Surabaya",
        email: "kreatif@mail.com",
        telepon: "08444556677",
        penanggung_jawab: "Ibu Tini",
        status: "aktif",
        total_siswa: 2,
        bidang: "Desain",
        statusPendaftaran: "belum",
      },
      {
        id: 5,
        nama_perusahaan: "CV Harapan",
        alamat: "Jl. Dahlia No. 9, Surabaya",
        email: "harapan@mail.com",
        telepon: "08555667788",
        penanggung_jawab: "Pak Budi",
        status: "aktif",
        total_siswa: 4,
        bidang: "Manufaktur",
        statusPendaftaran: "belum",
      },
      {
        id: 6,
        nama_perusahaan: "PT Solusi",
        alamat: "Jl. Flamboyan No. 11, Surabaya",
        email: "solusi@mail.com",
        telepon: "08666778899",
        penanggung_jawab: "Ibu Rani",
        status: "aktif",
        total_siswa: 6,
        bidang: "Konsultan",
        statusPendaftaran: "belum",
      },
      {
        id: 7,
        nama_perusahaan: "PT Digital Indonesia",
        alamat: "Jl. Gatot Subroto No. 15, Surabaya",
        email: "digital@mail.com",
        telepon: "08777889900",
        penanggung_jawab: "Pak Dodi",
        status: "aktif",
        total_siswa: 8,
        bidang: "Teknologi",
        statusPendaftaran: "belum",
      },
    ];

    setDudi(dummyDudi);
  }, []);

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

  const filteredDudi = dudi.filter((item) => {
    const matchName = item.nama_perusahaan
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchBidang = item.bidang
      ?.toLowerCase()
      .includes(searchBidang.toLowerCase()) || searchBidang === "";
    return matchName && matchBidang;
  });

  const totalPages = Math.ceil(filteredDudi.length / cardsPerPage);
  const startIndex = (currentPage - 1) * cardsPerPage;
  const currentCards = filteredDudi.slice(startIndex, startIndex + cardsPerPage);

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "menunggu":
        return "#9ca3af";
      case "diterima":
        return "#16a34a";
      case "ditolak":
        return "#dc2626";
      default:
        return "transparent";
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

  return (
    <div style={styles.layout}>
      {/* Notification */}
      {notification && notification.show && (
        <div style={styles.notification}>
          <div>
            <div style={{ fontWeight: "normal", marginBottom: "4px" }}>
              {notification.message}
            </div>
            <div style={{ fontWeight: "bold", fontSize: "14px" }}>
              Menunggu verifikasi dari perusahaan
            </div>
          </div>
          <FaTimes
            style={styles.closeIcon}
            onClick={() => setNotification(null)}
          />
        </div>
      )}

      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <FaSchool style={{ fontSize: "24px", color: "#2563eb" }} />
          <div>
            <h2 style={{ margin: 0, fontSize: "18px" }}>SIMMAS</h2>
            <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
              Panel Siswa
            </p>
          </div>
        </div>

        <nav style={styles.menu}>
          <div style={styles.menuItem}>
            <FaBuilding />
            <div>
              <b>Dashboard</b>
              <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                Ringkasan sistem
              </p>
            </div>
          </div>
          <div style={{ ...styles.menuItem, ...styles.menuItemActive }}>
            <FaBuilding />
            <div>
              <b>DUDI</b>
              <p style={{ margin: 0, fontSize: "12px", color: "#fff" }}>
                Cari tempat magang
              </p>
            </div>
          </div>
          <div style={styles.menuItem}>
            <FaUsers />
            <div>
              <b>Pengguna</b>
              <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                Manajemen user
              </p>
            </div>
          </div>
          <div style={styles.menuItem}>
            <FaCog />
            <div>
              <b>Pengaturan</b>
              <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                Konfigurasi sistem
              </p>
            </div>
          </div>
        </nav>

        <div style={styles.sidebarFooter}>
          <FaSchool />
          <div>
            <b style={{ fontSize: "14px" }}>SMK Negeri 1 Jenangan</b>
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
            <b>SMK Negeri 1 Jenangan</b>
            <p style={{ margin: 0, fontSize: "14px", color: "#6b7280" }}>
              Sistem Manajemen Magang Siswa
            </p>
          </div>
          <div style={styles.userInfo}>
            <FaUser />
            <div>
              <b>Nama Siswa</b>
              <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                Siswa
              </p>
            </div>
          </div>
        </div>

        <div style={styles.content}>
          <h2 style={{ marginBottom: "1.5rem" }}>Cari Tempat Magang</h2>

          {/* Search Section */}
          <div style={styles.searchSection}>
            <div style={styles.searchInputWrapper}>
              <FaSearch style={styles.searchIcon} />
              <input
                type="text"
                placeholder="Cari perusahaan"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={styles.searchInput}
              />
            </div>
            <div style={styles.searchInputWrapper}>
              <FaSearch style={styles.searchIcon} />
              <input
                type="text"
                placeholder="Bidang"
                value={searchBidang}
                onChange={(e) => setSearchBidang(e.target.value)}
                style={styles.searchInput}
              />
            </div>
          </div>

          {/* Cards Grid */}
          <div style={styles.cardsGrid}>
            {currentCards.map((item) => (
              <div key={item.id} style={styles.dudiCard}>
                <div style={styles.cardHeader}>
                  <div style={styles.logoPlaceholder}>
                    <FaBuilding style={{ fontSize: "24px", color: "#2563eb" }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <b style={{ fontSize: "16px" }}>{item.nama_perusahaan}</b>
                    {item.statusPendaftaran !== "belum" && (
                      <div
                        style={{
                          ...styles.statusBadge,
                          backgroundColor: getStatusColor(item.statusPendaftaran),
                        }}
                      >
                        {getStatusText(item.statusPendaftaran)}
                      </div>
                    )}
                  </div>
                </div>

                <div style={styles.cardInfo}>
                  <FaMapMarkerAlt style={{ color: "#6b7280", fontSize: "14px" }} />
                  <span style={{ fontSize: "14px", color: "#374151" }}>
                    {item.alamat}
                  </span>
                </div>

                <div style={styles.cardInfo}>
                  <FaUser style={{ color: "#6b7280", fontSize: "14px" }} />
                  <span style={{ fontSize: "14px", color: "#374151" }}>
                    {item.penanggung_jawab}
                  </span>
                </div>

                {/* Buttons row */}
                <div style={{ display: "flex", gap: "0.6rem" }}>
                  <button
                    style={styles.btnDetail}
                    onClick={() => navigate(`/detail-dudi/${item.id}`)}
                  >
                    <FaEye style={{ marginRight: "6px" }} /> Detail
                  </button>
                  <button
                    style={
                      item.statusPendaftaran === "belum"
                        ? styles.btnDaftar
                        : styles.btnDisabled
                    }
                    onClick={() => handleDaftar(item.id)}
                    disabled={item.statusPendaftaran !== "belum"}
                  >
                    <FaPaperPlane style={{ marginRight: "8px" }} />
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
            <div style={styles.pagination}>
              <button
                style={styles.btnPage}
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                {"<"}
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  style={
                    currentPage === i + 1
                      ? { ...styles.btnPage, ...styles.activePage }
                      : styles.btnPage
                  }
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                style={styles.btnPage}
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                {">"}
              </button>
            </div>
          )}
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
    fontFamily: "'Segoe UI', sans-serif",
    overflow: "hidden",
    position: "relative",
  },
  notification: {
    position: "fixed",
    top: "20px",
    right: "20px",
    background: "#16a34a",
    color: "#fff",
    padding: "16px 20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    zIndex: 1000,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    minWidth: "300px",
    maxWidth: "400px",
  },
  closeIcon: {
    cursor: "pointer",
    fontSize: "18px",
    flexShrink: 0,
  },
  sidebar: {
    width: "250px",
    minHeight: "100vh",
    background: "#ffffff",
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
    marginBottom: "1rem",
  },
  menu: {
    flex: 1,
  },
  menuItem: {
    display: "flex",
    gap: "0.8rem",
    alignItems: "center",
    borderRadius: "8px",
    padding: "0.6rem",
    cursor: "pointer",
    transition: "0.2s",
    marginBottom: "0.5rem",
  },
  menuItemActive: {
    background: "linear-gradient(90deg, #2563eb, #3b82f6)",
    color: "#fff",
  },
  sidebarFooter: {
    background: "#e5e7eb",
    borderRadius: "8px",
    padding: "0.8rem",
    fontSize: "14px",
    display: "flex",
    gap: "0.8rem",
    alignItems: "center",
  },
  main: {
    flex: 1,
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    overflow: "auto",
  },
  topbar: {
    width: "100%",
    background: "#fff",
    display: "flex",
    justifyContent: "space-between",
    padding: "1rem 2rem",
    borderBottom: "1px solid #e5e7eb",
  },
  userInfo: {
    display: "flex",
    gap: "0.6rem",
    alignItems: "center",
  },
  content: {
    flex: 1,
    padding: "2rem",
    width: "100%",
    overflowY: "auto",
  },
  searchSection: {
    display: "flex",
    gap: "1rem",
    marginBottom: "2rem",
  },
  searchInputWrapper: {
    position: "relative",
    flex: 1,
    maxWidth: "300px",
  },
  searchIcon: {
    position: "absolute",
    left: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#9ca3af",
  },
  searchInput: {
    width: "100%",
    padding: "10px 10px 10px 40px",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    fontSize: "14px",
    outline: "none",
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "1.5rem",
    marginBottom: "2rem",
  },
  dudiCard: {
    background: "#fff",
    borderRadius: "12px",
    padding: "1.5rem",
    border: "1px solid #e5e7eb",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  },
  cardHeader: {
    display: "flex",
    gap: "1rem",
    marginBottom: "1rem",
    alignItems: "flex-start",
  },
  logoPlaceholder: {
    width: "50px",
    height: "50px",
    borderRadius: "8px",
    background: "#f3f4f6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  statusBadge: {
    display: "inline-block",
    padding: "4px 12px",
    borderRadius: "6px",
    fontSize: "12px",
    color: "#fff",
    fontWeight: "600",
    marginTop: "6px",
  },
  cardInfo: {
    display: "flex",
    gap: "0.5rem",
    alignItems: "center",
    marginBottom: "0.8rem",
  },
  btnDetail: {
    flex: 1,
    background: "transparent",
    color: "#6b7280",
    border: "1px solid #d1d5db",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  btnDaftar: {
    flex: 2,
    background: "linear-gradient(90deg, #2563eb, #3b82f6)",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  btnDisabled: {
    flex: 2,
    background: "#9ca3af",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "not-allowed",
    fontWeight: "600",
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  pagination: {
    display: "flex",
    justifyContent: "center",
    gap: "6px",
    marginTop: "2rem",
    paddingTop: "1rem",
    borderTop: "1px solid #e5e7eb",
  },
  btnPage: {
    background: "transparent",
    border: "1px solid #e5e7eb",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "0.2s",
  },
  activePage: {
    background: "linear-gradient(90deg, #2563eb, #3b82f6)",
    color: "#fff",
    border: "none",
  },
};

export default SiswaDudi;
