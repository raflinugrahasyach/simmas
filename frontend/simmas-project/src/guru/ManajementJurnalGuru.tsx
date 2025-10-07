import React, { useState, useEffect, useRef } from "react";
import "../styles/ManajementJurnalGuru.css";
import {
  FaSchool,
  FaBuilding,
  FaUsers,
  FaCog,
  FaUser,
  FaSearch,
  FaFilter,
  FaBook,
  FaClock,
  FaThumbsUp,
  FaThumbsDown,
  FaStickyNote,
  FaEye,
  FaChevronDown,
  FaGraduationCap,
  FaChalkboardTeacher,
  FaSignOutAlt,
} from "react-icons/fa";
import { X, AlertCircle, FileText, Download, MessageSquare, Edit } from "lucide-react";

type Logbook = {
  id: number;
  magang_id: number;
  tanggal: string;
  kegiatan: string;
  kendala: string;
  file: string | null;
  status_verifikasi: "pending" | "disetujui" | "ditolak";
  catatan_guru: string;
  catatan_dudi: string;
  created_at: string;
  updated_at: string;
  siswa_id: number;
  siswa_nama: string;
  nis: string;
  kelas: string;
  jurusan: string;
  alamat: string;
  telepon: string;
};

const API_URL = "http://localhost:5000";

const ManajementJurnalGuru: React.FC = () => {
  const [logbooks, setLogbooks] = useState<Logbook[]>([]);
  const [selectedLogbook, setSelectedLogbook] = useState<Logbook | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showPerPageDropdown, setShowPerPageDropdown] = useState(false);
  const [filterOption, setFilterOption] = useState("terbaru");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [tempCatatan, setTempCatatan] = useState("");
  const [namaSekolah, setNamaSekolah] = useState("Loading...");
  const [showUserMenu, setShowUserMenu] = useState(false);
  
  const userMenuRef = useRef<HTMLDivElement>(null);

  const fetchLogbooks = () => {
    const token = localStorage.getItem("token"); // ambil token dari localStorage
    
    fetch(`${API_URL}/api/logbook`, {
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        console.log("Logbook data:", data);
        setLogbooks(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("Fetch logbook error:", err);
        setLogbooks([]);
      });
  };

  useEffect(() => {
    fetchLogbooks();

    fetch(`${API_URL}/api/school_settings`, {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.nama_sekolah) {
          setNamaSekolah(data.nama_sekolah);
        }
      })
      .catch((err) => console.error("Fetch school settings error:", err));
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
    // Clear any stored auth tokens/data
    localStorage.removeItem("authToken");
    sessionStorage.clear();
    
    // Redirect to login page
    alert("Logout berhasil! Anda akan diarahkan ke halaman login.");
    // In real app: window.location.href = "/login";
    console.log("Redirecting to login page...");
  };

  const handleViewDetail = (log: Logbook) => {
    setSelectedLogbook(log);
    setTempCatatan(log.catatan_guru);
    setIsEditMode(false);
  };

  const handleCloseDetail = () => {
    if (confirm("Tutup detail jurnal?")) {
      setSelectedLogbook(null);
      setIsEditMode(false);
    }
  };

  const handleSetujui = async () => {
    if (selectedLogbook) {
      try {
        await fetch(`${API_URL}/api/logbook/${selectedLogbook.id}/verifikasi`, {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status_verifikasi: "disetujui",
            catatan_guru: tempCatatan,
          }),
        });
        
        fetchLogbooks();
        alert("Jurnal telah disetujui");
        setSelectedLogbook(null);
      } catch (err) {
        console.error("Error approving:", err);
        alert("Gagal menyetujui jurnal");
      }
    }
  };

  const handleTolak = async () => {
    if (selectedLogbook && confirm("Apakah Anda yakin ingin menolak jurnal ini?")) {
      try {
        await fetch(`${API_URL}/api/logbook/${selectedLogbook.id}/verifikasi`, {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status_verifikasi: "ditolak",
            catatan_guru: tempCatatan,
          }),
        });
        
        fetchLogbooks();
        alert("Jurnal ditolak");
        setSelectedLogbook(null);
      } catch (err) {
        console.error("Error rejecting:", err);
        alert("Gagal menolak jurnal");
      }
    }
  };

  const handleDownload = () => {
    if (selectedLogbook && selectedLogbook.file) {
      window.open(`${API_URL}${selectedLogbook.file}`, '_blank');
    } else {
      alert("Tidak ada file untuk diunduh");
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(currentRows.map((log) => log.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id: number, checked: boolean) => {
    if (checked) {
      setSelectedIds([...selectedIds, id]);
    } else {
      setSelectedIds(selectedIds.filter((selectedId) => selectedId !== id));
    }
  };

  const handleCatatanChange = async (id: number, value: string) => {
    setLogbooks((prev) =>
      prev.map((log) => (log.id === id ? { ...log, catatan_guru: value } : log))
    );
    
    try {
      await fetch(`${API_URL}/api/logbook/${id}/catatan`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          catatan_guru: value,
        }),
      });
    } catch (err) {
      console.error("Error updating catatan:", err);
    }
  };

  const filteredLogbooks = logbooks.filter((log) => {
    const matchSearch =
      log.siswa_nama?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.kegiatan?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.kendala?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchStatus = statusFilter === "all" || log.status_verifikasi === statusFilter;

    return matchSearch && matchStatus;
  });

  const sortedLogbooks = [...filteredLogbooks].sort((a, b) => {
    switch (filterOption) {
      case "terbaru":
        return new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime();
      case "terlama":
        return new Date(a.tanggal).getTime() - new Date(b.tanggal).getTime();
      case "terakhir_diedit":
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(sortedLogbooks.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentRows = sortedLogbooks.slice(startIndex, startIndex + rowsPerPage);

  const totalLogbooks = logbooks.length;
  const pendingCount = logbooks.filter((log) => log.status_verifikasi === "pending").length;
  const disetujuiCount = logbooks.filter((log) => log.status_verifikasi === "disetujui").length;
  const ditolakCount = logbooks.filter((log) => log.status_verifikasi === "ditolak").length;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const formatDateLong = (dateString: string) => {
    const date = new Date(dateString);
    const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "disetujui":
        return { background: "#16a34a", color: "#fff" };
      case "pending":
        return { background: "#eab308", color: "#fff" };
      case "ditolak":
        return { background: "#dc2626", color: "#fff" };
      default:
        return { background: "#6b7280", color: "#fff" };
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "disetujui":
        return "Disetujui";
      case "pending":
        return "Belum Diverifikasi";
      case "ditolak":
        return "Ditolak";
      default:
        return status;
    }
  };

  if (selectedLogbook) {
    return (
      <div className="overlay">
        <div className="modal">
          <div className="header">
            <div className="headerLeft">
              <div className="iconWrapper">
                <FileText size={24} color="#0ea5e9" />
              </div>
              <div>
                <h2 className="title">Detail Jurnal Harian</h2>
                <p className="subtitle">{formatDateLong(selectedLogbook.tanggal)}</p>
              </div>
            </div>
            <button className="closeBtn" onClick={handleCloseDetail}>
              <X size={24} color="#6b7280" />
            </button>
          </div>

          <div className="content">
            <div className="section">
              <div className="sectionHeader">
                <AlertCircle size={20} color="#f59e0b" />
                <h3 className="sectionTitle">Kendala yang Dihadapi</h3>
              </div>
              <div className="kendalaBox">
                <p className="kendalaText">{selectedLogbook.kendala}</p>
              </div>
            </div>

            {selectedLogbook.file && (
              <div className="section">
                <div className="sectionHeader">
                  <FileText size={20} color="#10b981" />
                  <h3 className="sectionTitle">Dokumentasi</h3>
                </div>
                <div className="dokumentasiBox">
                  <div className="fileInfo">
                    <FileText size={20} color="#10b981" />
                    <span className="fileName">{selectedLogbook.file.split('/').pop()}</span>
                  </div>
                  <button className="btn-download" onClick={handleDownload}>
                    <Download size={16} />
                    <span>Unduh</span>
                  </button>
                </div>
              </div>
            )}

            <div className="section">
              <div className="sectionHeader">
                <MessageSquare size={20} color="#8b5cf6" />
                <h3 className="sectionTitle">Catatan Guru</h3>
                {!isEditMode && (
                  <button className="btn-edit" onClick={() => setIsEditMode(true)}>
                    <Edit size={16} />
                    <span>Edit</span>
                  </button>
                )}
              </div>
              
              {isEditMode ? (
                <textarea
                  className="textarea"
                  value={tempCatatan}
                  onChange={(e) => setTempCatatan(e.target.value)}
                  placeholder="Tambahkan catatan untuk siswa..."
                  rows={4}
                />
              ) : (
                <div className="catatanBox">
                  <p className="catatanText">
                    {tempCatatan || "Belum ada catatan dari guru"}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="footer">
            <div className="dateInfo">
              <span className="dateLabel">Dibuat: {formatDate(selectedLogbook.created_at)}</span>
              <span className="dateLabel">Diperbarui: {formatDate(selectedLogbook.updated_at)}</span>
            </div>
            <div className="buttonGroup">
              <button className="btn-setujui" onClick={handleSetujui}>
                <span>✓ Setujui</span>
              </button>
              <button className="btn-tolak" onClick={handleTolak}>
                <span>✕ Tolak</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebarHeader">
          <FaSchool className="sidebarIcon" />
          <div>
            <b>SIMMAS</b>
            <p className="sidebarSub">Panel Guru</p>
          </div>
        </div>

        <nav className="menu">
          <div className="menuItem">
            <FaChalkboardTeacher />
            <div>
              <b>Dashboard</b>
              <p className="menuDesc">Ringkasan sistem</p>
            </div>
          </div>
          <div className="menuItem">
            <FaBuilding />
            <div>
              <b>DUDI</b>
              <p className="menuDesc">Tempat magang</p>
            </div>
          </div>
          <div className="menuItem">
            <FaGraduationCap />
            <div>
              <b>Magang</b>
              <p className="menuDesc">Data siswa magang</p>
            </div>
          </div>
          <div className="menuItem menuItemActive">
            <FaBook />
            <div>
              <b>Jurnal Harian</b>
              <p className="menuDesc">Verifikasi logbook</p>
            </div>
          </div>
        </nav>

        <div className="sidebarFooter">
          <FaSchool />
          <div>
            <b className="schoolName">{namaSekolah}</b>
            <p className="systemVersion">Sistem Pelaporan v1.0</p>
          </div>
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div>
            <b>{namaSekolah}</b>
            <p className="topbarSub">Sistem Manajemen Magang Siswa</p>
          </div>
          
          {/* User Info with Flyout Menu */}
          <div className="user-info-wrapper" ref={userMenuRef}>
            <div 
              className="userInfo"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <FaUser className="icon" />
              <div>
                <b>Guru Pembimbing</b>
                <p className="roleText">Guru</p>
              </div>
            </div>

            {/* Flyout Menu */}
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
        </div>

        <div className="contentMain">
          <h2 className="pageTitle">
            <b>Manajemen Jurnal Harian Magang</b>
          </h2>

          <div className="statsGrid">
            <div className="statCard">
              <div className="statContent">
                <div>
                  <p className="statLabel">Total Logbook</p>
                  <h3 className="statValue">{totalLogbooks}</h3>
                  <p className="statDesc">Laporan harian terdaftar</p>
                </div>
                <div className="statIcon">
                  <FaBook className="statIconInner" />
                </div>
              </div>
            </div>

            <div className="statCard">
              <div className="statContent">
                <div>
                  <p className="statLabel">Belum Diverifikasi</p>
                  <h3 className="statValue">{pendingCount}</h3>
                  <p className="statDesc">Menunggu verifikasi</p>
                </div>
                <div className="statIcon">
                  <FaClock className="statIconInner" />
                </div>
              </div>
            </div>

            <div className="statCard">
              <div className="statContent">
                <div>
                  <p className="statLabel">Disetujui</p>
                  <h3 className="statValue">{disetujuiCount}</h3>
                  <p className="statDesc">Sudah diverifikasi</p>
                </div>
                <div className="statIcon">
                  <FaThumbsUp className="statIconInner" />
                </div>
              </div>
            </div>

            <div className="statCard">
              <div className="statContent">
                <div>
                  <p className="statLabel">Ditolak</p>
                  <h3 className="statValue">{ditolakCount}</h3>
                  <p className="statDesc">Perlu perbaikan</p>
                </div>
                <div className="statIcon">
                  <FaThumbsDown className="statIconInner" />
                </div>
              </div>
            </div>
          </div>

          <div className="headerSection">
            <div className="headerLeftSection">
              <FaStickyNote className="headerIcon" />
              <b className="headerTitle">Daftar Logbook Siswa</b>
            </div>
          </div>

          <div className="searchWrapper">
            <FaSearch className="searchIcon" />
            <input
              type="text"
              placeholder="Cari siswa, kegiatan atau kendala..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="searchInput"
            />
          </div>

          <div className="filterSection">
            <div className="filterLeft">
              <div className="filterGroup">
                <button
                  className="filterButton"
                  onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                >
                  <FaFilter className="filterIcon" />
                  Tampilkan Filter
                  <FaChevronDown className="chevronIcon" />
                </button>
                {showFilterDropdown && (
                  <div className="dropdownMenu">
                    <div className="dropdownHeader">Urutan</div>
                    <div
                      className="dropdownItem"
                      onClick={() => {
                        setFilterOption("terbaru");
                        setShowFilterDropdown(false);
                      }}
                    >
                      Urutan Terbaru
                    </div>
                    <div
                      className="dropdownItem"
                      onClick={() => {
                        setFilterOption("terlama");
                        setShowFilterDropdown(false);
                      }}
                    >
                      Urutan Terlama
                    </div>
                    <div
                      className="dropdownItem"
                      onClick={() => {
                        setFilterOption("terakhir_diedit");
                        setShowFilterDropdown(false);
                      }}
                    >
                      Terakhir Diedit
                    </div>
                  </div>
                )}
              </div>

              <div className="filterGroup">
                <button
                  className="filterButton statusButton"
                  onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                >
                  Status
                  <FaChevronDown className="chevronIcon" />
                </button>
                {showStatusDropdown && (
                  <div className="dropdownMenu">
                    <div
                      className="dropdownItem"
                      onClick={() => {
                        setStatusFilter("all");
                        setShowStatusDropdown(false);
                      }}
                    >
                      Semua Status
                    </div>
                    <div
                      className="dropdownItem"
                      onClick={() => {
                        setStatusFilter("pending");
                        setShowStatusDropdown(false);
                      }}
                    >
                      Belum Diverifikasi
                    </div>
                    <div
                      className="dropdownItem"
                      onClick={() => {
                        setStatusFilter("disetujui");
                        setShowStatusDropdown(false);
                      }}
                    >
                      Disetujui
                    </div>
                    <div
                      className="dropdownItem"
                      onClick={() => {
                        setStatusFilter("ditolak");
                        setShowStatusDropdown(false);
                      }}
                    >
                      Ditolak
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="filterRight">
              <span className="perPageLabel">Tampilkan:</span>
              <div className="filterGroup">
                <button
                  className="perPageButton"
                  onClick={() => setShowPerPageDropdown(!showPerPageDropdown)}
                >
                  {rowsPerPage}
                  <FaChevronDown className="chevronIcon" />
                </button>
                {showPerPageDropdown && (
                  <div className="dropdownMenu">
                    <div
                      className="dropdownItem"
                      onClick={() => {
                        setRowsPerPage(3);
                        setShowPerPageDropdown(false);
                        setCurrentPage(1);
                      }}
                    >
                      3
                    </div>
                    <div
                      className="dropdownItem"
                      onClick={() => {
                        setRowsPerPage(5);
                        setShowPerPageDropdown(false);
                        setCurrentPage(1);
                      }}
                    >
                      5
                    </div>
                    <div
                      className="dropdownItem"
                      onClick={() => {
                        setRowsPerPage(10);
                        setShowPerPageDropdown(false);
                        setCurrentPage(1);
                      }}
                    >
                      10
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="tableWrapper">
            <div className="tableHeader">
              <div className="colCheckbox">
                <input
                  type="checkbox"
                  checked={selectedIds.length === currentRows.length && currentRows.length > 0}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="checkbox"
                />
              </div>
              <div className="colSiswa"><b>Siswa & Tanggal</b></div>
              <div className="colKegiatan"><b>Kegiatan & Kendala</b></div>
              <div className="colStatus"><b>Status</b></div>
              <div className="colCatatan"><b>Catatan Guru</b></div>
              <div className="colAksi"><b>Aksi</b></div>
            </div>
            <div className="divider"></div>

            {currentRows.map((log) => (
              <div key={log.id}>
                <div className="tableRow">
                  <div className="colCheckbox">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(log.id)}
                      onChange={(e) => handleSelectOne(log.id, e.target.checked)}
                      className="checkbox"
                    />
                  </div>
                  <div className="colSiswa">
                    <b className="siswaName">{log.siswa_nama}</b>
                    <p className="infoText">NIS: {log.nis}</p>
                    <p className="infoText">Kelas: {log.kelas} - {log.jurusan}</p>
                    <p className="infoText">{formatDate(log.tanggal)}</p>
                  </div>
                  <div className="colKegiatan">
                    <p className="kegiatanLabel">
                      <b>Kegiatan:</b>
                    </p>
                    <p className="activityText">{log.kegiatan}</p>
                    <p className="kendalaLabel">
                      <b>Kendala:</b>
                    </p>
                    <p className="activityText">{log.kendala}</p>
                  </div>
                  <div className="colStatus">
                    <div
                      className={`statusBadge ${log.status_verifikasi}`}
                      style={getStatusStyle(log.status_verifikasi)}
                    >
                      {getStatusText(log.status_verifikasi)}
                    </div>
                  </div>
                  <div className="colCatatan">
                    <input
                      type="text"
                      placeholder="Belum ada catatan"
                      value={log.catatan_guru}
                      onChange={(e) => handleCatatanChange(log.id, e.target.value)}
                      className="catatanInput"
                    />
                  </div>
                  <div className="colAksi">
                    <button
                      className="btnIcon"
                      onClick={() => handleViewDetail(log)}
                    >
                      <FaEye className="eyeIcon" />
                    </button>
                  </div>
                </div>
                <div className="divider"></div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="btnPage"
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
                      ? "btnPage activePage"
                      : "btnPage"
                  }
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                className="btnPage"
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

export default ManajementJurnalGuru;