import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ManajementJurnalSiswa.css";
import {
  FaSchool,
  FaBuilding,
  FaChalkboardTeacher,
  FaBook,
  FaGraduationCap,
  FaUsers,
  FaUser,
  FaSearch,
  FaStickyNote,
  FaEye,
  FaPlus,
  FaEdit,
  FaTrash,
  FaInfoCircle,
  FaCalendarAlt,
  FaUpload,
  FaFileAlt,
  FaExclamationTriangle,
  FaTimes,
} from "react-icons/fa";

// Tipe data
type Logbook = {
  id: number;
  tanggal: string;
  kegiatan: string;
  status_verifikasi: "pending" | "disetujui" | "ditolak";
  catatan_guru: string;
  file?: { name: string; url: string } | null;
};

type ViewMode = "list" | "detail" | "edit";

const JurnalManagementSystem: React.FC = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("jurnal");
  const [logbooks, setLogbooks] = useState<Logbook[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("semua");
  const [monthFilter, setMonthFilter] = useState("semua");
  const [yearFilter, setYearFilter] = useState("semua");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [selectedLogbook, setSelectedLogbook] = useState<Logbook | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [logbookToDelete, setLogbookToDelete] = useState<number | null>(null);

  // State untuk edit form
  const [editTanggal, setEditTanggal] = useState("");
  const [editDeskripsi, setEditDeskripsi] = useState("");
  const [editFile, setEditFile] = useState<File | null>(null);
  const [errorFile, setErrorFile] = useState("");
  const [showConfirmUpdate, setShowConfirmUpdate] = useState(false);
  const [showConfirmDeleteFile, setShowConfirmDeleteFile] = useState(false);

  useEffect(() => {
    const dummyLogbooks: Logbook[] = [
      {
        id: 1,
        tanggal: "2024-03-03",
        kegiatan: "Kegiatan: pengembangan frontend dengan React.js implementasi",
        status_verifikasi: "ditolak",
        catatan_guru: "Catatan Guru: silang.",
        file: { name: "screenshot.png", url: "#" },
      },
      {
        id: 2,
        tanggal: "2024-03-02",
        kegiatan: "Belajar backend dengan Laravel menggunakan routing REST API sederhana.",
        status_verifikasi: "pending",
        catatan_guru: "",
        file: null,
      },
      {
        id: 3,
        tanggal: "2024-03-01",
        kegiatan: "Mempelajari desain UI/UX dasar menggunakan Figma. Melakukan analisis user experience dan wireframing untuk antarmuka yang user-friendly.",
        status_verifikasi: "disetujui",
        catatan_guru: "Bagus implementasinya",
        file: { name: "dokumentasi.pdf", url: "#" },
      },
    ];
    setLogbooks(dummyLogbooks);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, monthFilter, yearFilter]);

  const handleMenuClick = (menu: string) => {
    setActiveMenu(menu);
    switch (menu) {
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
        // Stay on current page
        break;
      default:
        break;
    }
  };

  const getMonthLabel = (monthNum: string) => {
    return new Date(2000, parseInt(monthNum) - 1, 1).toLocaleDateString("id-ID", { month: "short" });
  };

  const uniqueYears = [...new Set(logbooks.map((log) => new Date(log.tanggal).getFullYear()))].sort((a, b) => b - a);

  const filteredLogbooks = logbooks
    .filter((log) => log.kegiatan.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter((log) => {
      if (statusFilter === "semua") return true;
      return log.status_verifikasi === statusFilter;
    })
    .filter((log) => {
      const date = new Date(log.tanggal);
      const logMonth = (date.getMonth() + 1).toString().padStart(2, "0");
      const logYear = date.getFullYear().toString();
      if (monthFilter !== "semua" && logMonth !== monthFilter) return false;
      if (yearFilter !== "semua" && logYear !== yearFilter) return false;
      return true;
    });

  const totalPages = Math.ceil(filteredLogbooks.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentRows = filteredLogbooks.slice(startIndex, startIndex + rowsPerPage);

  // Stats
  const totalJurnal = logbooks.length;
  const disetujuiCount = logbooks.filter((log) => log.status_verifikasi === "disetujui").length;
  const pendingCount = logbooks.filter((log) => log.status_verifikasi === "pending").length;
  const ditolakCount = logbooks.filter((log) => log.status_verifikasi === "ditolak").length;

  const formatTanggal = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("id-ID", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Handle View Detail
  const handleViewDetail = (logbook: Logbook) => {
    setSelectedLogbook(logbook);
    setViewMode("detail");
  };

  // Handle Edit
  const handleEdit = (logbook: Logbook) => {
    setSelectedLogbook(logbook);
    setEditTanggal(logbook.tanggal);
    setEditDeskripsi(logbook.kegiatan);
    setEditFile(null);
    setErrorFile("");
    setViewMode("edit");
  };

  // Handle File Change
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 5 * 1024 * 1024) {
        setErrorFile("File terlalu besar! Maksimal 5MB");
        setEditFile(null);
      } else {
        setEditFile(selectedFile);
        setErrorFile("");
      }
    }
  };

  // Handle Delete File
  const handleDeleteFile = () => {
    setShowConfirmDeleteFile(true);
  };

  const confirmDeleteFile = () => {
    if (selectedLogbook) {
      setLogbooks(
        logbooks.map((log) =>
          log.id === selectedLogbook.id ? { ...log, file: null } : log
        )
      );
      setSelectedLogbook({ ...selectedLogbook, file: null });
    }
    setEditFile(null);
    setShowConfirmDeleteFile(false);
  };

  // Handle Update
  const handleUpdate = () => {
    if (editDeskripsi.length < 50) {
      alert("Deskripsi minimal 50 karakter!");
      return;
    }
    setShowConfirmUpdate(true);
  };

  const confirmUpdate = () => {
    if (selectedLogbook) {
      const updatedLogbook: Logbook = {
        ...selectedLogbook,
        tanggal: editTanggal,
        kegiatan: editDeskripsi,
        file: editFile ? { name: editFile.name, url: "#" } : selectedLogbook.file,
      };

      setLogbooks(
        logbooks.map((log) => (log.id === selectedLogbook.id ? updatedLogbook : log))
      );
      setShowConfirmUpdate(false);
      setViewMode("list");
      alert("Jurnal berhasil diperbarui! ✅");
    }
  };

  // Handle Delete
  const handleDelete = (id: number) => {
    setLogbookToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (logbookToDelete) {
      setLogbooks(logbooks.filter((log) => log.id !== logbookToDelete));
      setShowDeleteModal(false);
      setLogbookToDelete(null);
      alert("Jurnal berhasil dihapus! 🗑️");
    }
  };

  // Back to List
  const handleBackToList = () => {
    setViewMode("list");
    setSelectedLogbook(null);
  };

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery("");
    setStatusFilter("semua");
    setMonthFilter("semua");
    setYearFilter("semua");
  };

  // Render Detail View
  const renderDetailView = () => {
    if (!selectedLogbook) return null;

    return (
      <div className="detail-container">
        <div className="detail-header">
          <h2>Detail Jurnal Harian</h2>
          <button className="close-btn" onClick={handleBackToList}>
            <FaTimes />
          </button>
        </div>

        <div className="detail-content">
          {/* Info Box */}
          <div className="info-box">
            <FaInfoCircle className="info-icon" />
            <div>
              <b>Informasi Jurnal</b>
              <p className="info-text">
                Anda sedang melihat detail jurnal. Untuk mengubah data, klik tombol Edit.
              </p>
            </div>
          </div>

          {/* Status Warning */}
          {selectedLogbook.status_verifikasi === "ditolak" && (
            <div className="warning-box">
              <FaExclamationTriangle className="warning-icon" />
              <span className="warning-text">
                <b>Jurnal ini ditolak dan perlu diperbaiki</b>
              </span>
            </div>
          )}

          {/* Basic Info */}
          <h4 className="section-title">Informasi Dasar</h4>
          <div className="divider"></div>
          <div className="row">
            <div className="form-group">
              <label className="label">Tanggal</label>
              <div className="read-only-field">{formatTanggal(selectedLogbook.tanggal)}</div>
            </div>
            <div className="form-group">
              <label className="label">Status Verifikasi</label>
              <span className={`status-badge status-${selectedLogbook.status_verifikasi}`}>
                {selectedLogbook.status_verifikasi.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Activity */}
          <h4 className="section-title">Kegiatan Harian</h4>
          <div className="divider"></div>
          <div className="form-group">
            <label className="label">Deskripsi Kegiatan</label>
            <div className="read-only-area">{selectedLogbook.kegiatan}</div>
          </div>

          {/* File */}
          {selectedLogbook.file && (
            <>
              <h4 className="section-title">Dokumentasi Pendukung</h4>
              <div className="divider"></div>
              <div className="file-box">
                <FaFileAlt className="file-icon" />
                <div className="file-info">
                  <b>File Terlampir</b>
                  <p>{selectedLogbook.file.name}</p>
                </div>
              </div>
            </>
          )}

          {/* Feedback */}
          {selectedLogbook.catatan_guru && (
            <>
              <h4 className="section-title">Feedback Guru</h4>
              <div className="divider"></div>
              <div className="feedback-box">
                <p>{selectedLogbook.catatan_guru}</p>
              </div>
            </>
          )}

          {/* Actions */}
          <div className="footer">
            <button className="btn-cancel" onClick={handleBackToList}>
              Kembali
            </button>
            <button
              className="btn-submit"
              onClick={() => handleEdit(selectedLogbook)}
            >
              <FaEdit /> Edit Jurnal
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Render Edit View
  const renderEditView = () => {
    if (!selectedLogbook) return null;

    return (
      <div className="detail-container">
        <div className="detail-header">
          <h2>Edit Jurnal Harian</h2>
          <button className="close-btn" onClick={handleBackToList}>
            <FaTimes />
          </button>
        </div>

        <div className="detail-content">
          {/* Info Box */}
          <div className="info-box">
            <FaInfoCircle className="info-icon" />
            <div>
              <b>Panduan Penulisan Jurnal</b>
              <ul className="info-list">
                <li>Minimal 50 karakter untuk deskripsi kegiatan</li>
                <li>Deskripsikan kegiatan dengan detail dan spesifik</li>
                <li>Sertakan kendala yang dihadapi (jika ada)</li>
                <li>Upload dokumentasi pendukung untuk memperkuat laporan</li>
              </ul>
            </div>
          </div>

          {/* Status Warning */}
          {selectedLogbook.status_verifikasi === "ditolak" && (
            <div className="warning-box">
              <FaExclamationTriangle className="warning-icon" />
              <span className="warning-text">
                <b>Jurnal ini ditolak dan perlu diperbaiki</b>
              </span>
            </div>
          )}

          {/* Basic Info */}
          <h4 className="section-title">Informasi Dasar</h4>
          <div className="divider"></div>
          <div className="row">
            <div className="form-group">
              <label className="label required">
                Tanggal <span className="required">*</span>
              </label>
              <div className="input-wrapper">
                <FaCalendarAlt className="icon" />
                <input
                  type="date"
                  className="input-with-icon"
                  value={editTanggal}
                  onChange={(e) => setEditTanggal(e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="label">Status</label>
              <div className="read-only-field edit-mode">
                Edit Mode
              </div>
            </div>
          </div>

          {/* Activity */}
          <h4 className="section-title">Kegiatan Harian</h4>
          <div className="divider"></div>
          <div className="form-group">
            <div className="label-row">
              <label className="label required">
                Deskripsi Kegiatan <span className="required">*</span>
              </label>
              <span className={`counter ${editDeskripsi.length >= 50 ? "valid" : "invalid"}`}>
                {editDeskripsi.length}/50 minimum
              </span>
            </div>
            <textarea
              className="textarea"
              value={editDeskripsi}
              onChange={(e) => setEditDeskripsi(e.target.value)}
              placeholder="Tuliskan kegiatan harian anda..."
            />
          </div>

          {/* File Upload */}
          <h4 className="section-title">Dokumentasi Pendukung</h4>
          <div className="divider"></div>
          <div className="form-group">
            <label className="label">Upload File (Opsional)</label>

            {!editFile && !selectedLogbook.file ? (
              <div className="upload-box">
                <FaUpload className="upload-icon" />
                <b>Pilih file dokumentasi</b>
                <p>PDF, DOC, JPG, PNG (max 5MB)</p>
                <label className="btn-upload">
                  Browse File
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                  />
                </label>
                {errorFile && <p className="error-text">{errorFile}</p>}
              </div>
            ) : (
              <div className="file-box">
                <FaFileAlt className="file-icon" />
                <div className="file-info">
                  <b>File Terpilih</b>
                  <p>{editFile ? editFile.name : selectedLogbook.file?.name}</p>
                </div>
                <FaTrash
                  className="trash-icon"
                  onClick={handleDeleteFile}
                />
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="footer">
            <button className="btn-cancel" onClick={handleBackToList}>
              Batal
            </button>
            <button className="btn-submit" onClick={handleUpdate}>
              Update Jurnal
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Render List View
  const renderListView = () => (
    <>
      <div className="header-with-btn">
        <h2>Jurnal Harian Magang</h2>
        <button className="add-btn">
          <FaPlus /> Tambah Jurnal
        </button>
      </div>

      {/* Reminder */}
      <div className="reminder-box">
        <FaStickyNote className="reminder-icon" />
        <div>
          <b>Jangan lupa jurnal hari ini!</b>
          <p className="reminder-text">
            Anda belum membuat jurnal untuk hari ini
          </p>
          <button className="reminder-btn">Buat Sekarang</button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <b>Total Jurnal</b>
          <h2>{totalJurnal}</h2>
          <p>Jurnal yang sudah dibuat</p>
        </div>
        <div className="stat-card">
          <b>Disetujui</b>
          <h2>{disetujuiCount}</h2>
          <p>Jurnal disetujui guru</p>
        </div>
        <div className="stat-card">
          <b>Menunggu</b>
          <h2>{pendingCount}</h2>
          <p>Belum diverifikasi</p>
        </div>
        <div className="stat-card">
          <b>Ditolak</b>
          <h2>{ditolakCount}</h2>
          <p>Perlu diperbaiki</p>
        </div>
      </div>

      {/* History */}
      <h3 className="history-title">
        <FaStickyNote className="history-icon" /> Riwayat Jurnal
      </h3>

      {/* Search */}
      <div className="search-wrapper">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Cari kegiatan atau kendala..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Filters */}
      <div className="filter-row">
        <div className="filter-group">
          <label>Status</label>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="semua">Semua Status</option>
            <option value="disetujui">Disetujui</option>
            <option value="pending">Menunggu Verif</option>
            <option value="ditolak">Ditolak</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Bulan</label>
          <select value={monthFilter} onChange={(e) => setMonthFilter(e.target.value)}>
            <option value="semua">Semua Bulan</option>
            {Array.from({ length: 12 }, (_, i) => {
              const month = String(i + 1).padStart(2, "0");
              return (
                <option key={month} value={month}>
                  {getMonthLabel(month)}
                </option>
              );
            })}
          </select>
        </div>
        <div className="filter-group">
          <label>Tahun</label>
          <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
            <option value="semua">Semua Tahun</option>
            {uniqueYears.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label>Tampilkan</label>
          <select value={rowsPerPage} onChange={(e) => setRowsPerPage(Number(e.target.value))}>
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
          <span>per halaman</span>
        </div>
        <button className="reset-btn" onClick={handleResetFilters}>
          Reset Filter
        </button>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <div className="table-header">
          <div className="table-header-cell"><b>Tanggal</b></div>
          <div className="table-header-cell"><b>Kegiatan & Kendala</b></div>
          <div className="table-header-cell"><b>Status</b></div>
          <div className="table-header-cell"><b>Feedback Guru</b></div>
          <div className="table-header-cell"><b>Aksi</b></div>
        </div>
        <div className="divider"></div>

        {currentRows.map((log) => (
          <div key={log.id} className="table-row">
            <div className="table-cell">{formatTanggal(log.tanggal)}</div>
            <div className="table-cell kegiatan-cell">
              {log.kegiatan.substring(0, 60)}
              {log.kegiatan.length > 60 ? "..." : ""}
            </div>
            <div className="table-cell">
              <span className={`status-badge status-${log.status_verifikasi}`}>
                {log.status_verifikasi === "pending" ? "Menunggu Verif" : log.status_verifikasi === "disetujui" ? "Disetujui" : "Ditolak"}
              </span>
            </div>
            <div className="table-cell">
              {log.catatan_guru ? (
                <>
                  <span>[ ] Catatan Guru</span>
                  <FaEye className="eye-icon" style={{ marginLeft: "5px" }} />
                </>
              ) : (
                "Belum ada feedback"
              )}
            </div>
            <div className="table-cell action-buttons">
              <button
                className="btn-icon"
                onClick={() => handleViewDetail(log)}
                title="Lihat Detail"
              >
                <FaEye />
              </button>
              <button
                className="btn-icon"
                onClick={() => handleEdit(log)}
                title="Edit"
              >
                <FaEdit />
              </button>
              <button
                className="btn-icon btn-danger"
                onClick={() => handleDelete(log.id)}
                title="Hapus"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={`btn-page ${currentPage === i + 1 ? "active-page" : ""}`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </>
  );

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <FaSchool className="sidebar-logo" />
          <div>
            <h2 className="sidebar-title">SIMMAS</h2>
            <p className="sidebar-subtitle">Panel Siswa</p>
          </div>
        </div>

        <nav className="menu">
          <div 
            className={`menu-item ${activeMenu === "dashboard" ? "active" : ""}`}
            onClick={() => handleMenuClick("dashboard")}
          >
            <FaChalkboardTeacher className="menu-icon" /> <b>Dashboard</b>
          </div>
          <div 
            className={`menu-item ${activeMenu === "dudi" ? "active" : ""}`}
            onClick={() => handleMenuClick("dudi")}
          >
            <FaBuilding className="menu-icon" /> <b>DUDI</b>
          </div>
          <div 
            className={`menu-item ${activeMenu === "magang" ? "active" : ""}`}
            onClick={() => handleMenuClick("magang")}
          >
            <FaGraduationCap className="menu-icon" /> <b>Magang</b>
          </div>
          <div 
            className={`menu-item ${activeMenu === "jurnal" ? "active" : ""}`}
            onClick={() => handleMenuClick("jurnal")}
          >
            <FaBook className="menu-icon" /> <b>Jurnal Harian</b>
          </div>
        </nav>
        <div className="sidebar-footer">
          <FaSchool className="logo" />
          <div>
            <b>SMK Negeri 1 Jenangan</b>
            <p>Sistem Pelaporan v1.0</p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="main">
        {/* Topbar */}
        <div className="topbar">
          <div>
            <b>SMK Negeri 1 Jenangan</b>
            <p className="topbar-subtitle">
              Sistem Manajemen Magang
            </p>
          </div>
          <div className="user-info">
            <FaUser className="user-icon" />
            <div>
              <b>Budi Santoso</b>
              <p className="user-role">Siswa</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="content">
          {viewMode === "list" && renderListView()}
          {viewMode === "detail" && renderDetailView()}
          {viewMode === "edit" && renderEditView()}
        </div>
      </main>

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Konfirmasi Hapus</h3>
            <p>Apakah Anda yakin ingin menghapus jurnal ini?</p>
            <div className="modal-actions">
              <button
                className="btn-cancel"
                onClick={() => setShowDeleteModal(false)}
              >
                Batal
              </button>
              <button
                className="btn-submit btn-danger"
                onClick={confirmDelete}
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update Modal */}
      {showConfirmUpdate && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Konfirmasi Update</h3>
            <p>Apakah Anda yakin ingin memperbarui jurnal ini?</p>
            <div className="modal-actions">
              <button
                className="btn-cancel"
                onClick={() => setShowConfirmUpdate(false)}
              >
                Batal
              </button>
              <button className="btn-submit" onClick={confirmUpdate}>
                Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete File Modal */}
      {showConfirmDeleteFile && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Konfirmasi Hapus File</h3>
            <p>Apakah Anda yakin ingin menghapus file yang dipilih?</p>
            <div className="modal-actions">
              <button
                className="btn-cancel"
                onClick={() => setShowConfirmDeleteFile(false)}
              >
                Batal
              </button>
              <button
                className="btn-submit btn-danger"
                onClick={confirmDeleteFile}
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JurnalManagementSystem;