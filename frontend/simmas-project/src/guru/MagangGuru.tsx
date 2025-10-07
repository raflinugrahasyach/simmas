/**
 * MagangGuru Component
 * 
 * Halaman manajemen magang untuk guru pembimbing
 * - Menampilkan statistik magang (Total, Aktif, Selesai, Pending)
 * - CRUD data magang siswa
 * - Filter dan search data
 * - Penilaian siswa magang
 * 
 * API Endpoints:
 * - GET  /api/magang - Ambil semua data magang
 * - POST /api/magang - Tambah data magang
 * - PUT  /api/magang/:id - Update data magang
 * - DELETE /api/magang/:id - Hapus data magang
 * - GET  /api/siswa-list - Ambil list siswa
 * - GET  /api/guru-list - Ambil list guru
 * - GET  /api/dudi-list - Ambil list DUDI
 * - GET  /api/school_settings - Ambil pengaturan sekolah
 */

import React, { useState, useEffect, useRef } from "react";
import "../styles/MagangGuru.css";
import {
  FaSchool,
  FaBuilding,
  FaUsers,
  FaGraduationCap,
  FaBook,
  FaUserGraduate,
  FaCheckCircle,
  FaCalendar,
  FaPlus,
  FaTrash,
  FaEdit,
  FaTimes,
  FaSearch,
  FaChalkboardTeacher,
  FaSignOutAlt,
} from "react-icons/fa";

// Types
type SiswaMagang = {
  id: number;
  siswa_id: number;
  nama_siswa: string;
  nis: string;
  kelas: string;
  jurusan: string;
  guru_id: number;
  nama_guru: string;
  nip: string;
  dudi_id: number;
  nama_dudi: string;
  alamat_dudi: string;
  pj_dudi: string;
  tanggal_mulai: string;
  tanggal_selesai: string;
  status: "pending" | "diterima" | "berlangsung" | "selesai";
  nilai_akhir?: number;
};

type Siswa = {
  id: number;
  nama: string;
  nis: string;
};

type Guru = {
  id: number;
  nama: string;
  nip: string;
};

type Dudi = {
  id: number;
  nama_perusahaan: string;
};

type Notification = {
  message: string;
  show: boolean;
};

const MagangGuru: React.FC = () => {
  const [data, setData] = useState<SiswaMagang[]>([]);
  const [namaSekolah, setNamaSekolah] = useState("Loading...");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("semua");
  const [currentPage, setCurrentPage] = useState(1);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [showConfirm, setShowConfirm] = useState<null | number>(null);
  const [showFormTambah, setShowFormTambah] = useState(false);
  const [showFormEdit, setShowFormEdit] = useState(false);
  const [selectedMagang, setSelectedMagang] = useState<SiswaMagang | null>(null);
  const [siswaList, setSiswaList] = useState<Siswa[]>([]);
  const [guruList, setGuruList] = useState<Guru[]>([]);
  const [dudiList, setDudiList] = useState<Dudi[]>([]);
  const [showUserMenu, setShowUserMenu] = useState(false);
  
  const userMenuRef = useRef<HTMLDivElement>(null);
  
  const dataPerPage = 5;

  const fetchData = () => {
    fetch("http://localhost:5000/api/magang", {
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((result) => {
        console.log("Magang data:", result);
        setData(Array.isArray(result) ? result : []);
      })
      .catch((err) => {
        console.error("Fetch magang error:", err);
        setData([]);
      });
  };

  useEffect(() => {
    fetchData();

    fetch("http://localhost:5000/api/school_settings", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((result) => {
        console.log("School settings:", result);
        if (result.nama_sekolah) {
          setNamaSekolah(result.nama_sekolah);
        }
      })
      .catch((err) => console.error("Fetch school settings error:", err));

    fetch("http://localhost:5000/api/siswa-list", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((result) => setSiswaList(result))
      .catch((err) => console.error("Fetch siswa error:", err));

    fetch("http://localhost:5000/api/guru-list", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((result) => setGuruList(result))
      .catch((err) => console.error("Fetch guru error:", err));

    fetch("http://localhost:5000/api/dudi-list", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((result) => setDudiList(result))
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
    // Clear any stored auth tokens/data
    localStorage.removeItem("authToken");
    sessionStorage.clear();
    
    // Redirect to login page
    alert("Logout berhasil! Anda akan diarahkan ke halaman login.");
    // In real app: window.location.href = "/login";
    console.log("Redirecting to login page...");
  };

  const filteredData = data.filter((item) => {
    const matchSearch =
      item.nama_siswa?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.nama_guru?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.nama_dudi?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchFilter =
      filterStatus === "semua" ? true : item.status === filterStatus;
    return matchSearch && matchFilter;
  });

  const totalPages = Math.ceil(filteredData.length / dataPerPage);
  const startIndex = (currentPage - 1) * dataPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + dataPerPage);

  const totalDiterima = data.filter((d) => d.status === "diterima").length;
  const totalBerlangsung = data.filter((d) => d.status === "berlangsung").length;
  const totalSelesai = data.filter((d) => d.status === "selesai").length;
  const totalPending = data.filter((d) => d.status === "pending").length;

  const handleDelete = (id: number) => {
    fetch(`http://localhost:5000/api/magang/${id}`, {
      method: "DELETE",
      credentials: "include",
    })
      .then(() => {
        fetchData();
        setShowConfirm(null);
        setNotification({
          message: "Data berhasil dihapus",
          show: true,
        });
        setTimeout(() => setNotification(null), 2000);
      })
      .catch((err) => console.error("Delete error:", err));
  };

  const handleEdit = (item: SiswaMagang) => {
    setSelectedMagang(item);
    setShowFormEdit(true);
  };

  if (notification?.show) {
    setTimeout(() => setNotification(null), 2000);
  }

  return (
    <div className="layout">
      {notification && (
        <div className="notification">
          {notification.message}
          <FaTimes
            className="closeIcon"
            onClick={() => setNotification(null)}
          />
        </div>
      )}

      {showConfirm && (
        <div className="overlay">
          <div className="confirmBox">
            <p>Yakin ingin menghapus data ini?</p>
            <div className="confirmButtons">
              <button
                className="btnDelete"
                onClick={() => handleDelete(showConfirm)}
              >
                Hapus
              </button>
              <button className="btnCancel" onClick={() => setShowConfirm(null)}>
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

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
          <div className="menuItem menuItemActive">
            <FaGraduationCap />
            <div>
              <b>Magang</b>
              <p className="menuDesc">Data siswa magang</p>
            </div>
          </div>
          <div className="menuItem">
            <FaBook />
            <div>
              <b>Jurnal Harian</b>
              <p className="menuDesc">Catatan harian</p>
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
              <FaUserGraduate className="icon" />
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

        <div className="content">
          <h2 className="pageTitle">Manajemen Siswa Magang</h2>

          <div className="statsRow">
            <div className="statCard">
              <div>
                <b>Total Siswa</b>
                <p className="statNumber">{totalDiterima}</p>
                <span className="statDesc">Siswa diterima</span>
              </div>
              <FaUsers className="statIcon" />
            </div>
            <div className="statCard">
              <div>
                <b>Aktif</b>
                <p className="statNumber">{totalBerlangsung}</p>
                <span className="statDesc">Sedang magang</span>
              </div>
              <FaGraduationCap className="statIcon" />
            </div>
            <div className="statCard">
              <div>
                <b>Selesai</b>
                <p className="statNumber">{totalSelesai}</p>
                <span className="statDesc">Magang selesai</span>
              </div>
              <FaCheckCircle className="statIcon" />
            </div>
            <div className="statCard">
              <div>
                <b>Pending</b>
                <p className="statNumber">{totalPending}</p>
                <span className="statDesc">Menunggu penempatan</span>
              </div>
              <FaCalendar className="statIcon" />
            </div>
          </div>

          <div className="sectionHeader">
            <div className="sectionTitle">
              <FaUsers className="sectionIcon" />
              <b>Daftar Siswa Magang</b>
            </div>
            <button className="btnTambah" onClick={() => setShowFormTambah(true)}>
              <FaPlus /> Tambah
            </button>
          </div>

          <div className="searchRow">
            <div className="searchInputWrapper">
              <FaSearch className="searchIcon" />
              <input
                type="text"
                placeholder="Cari siswa, guru, DUDI..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="searchInput"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="filterDropdown"
            >
              <option value="semua">Semua</option>
              <option value="pending">Pending</option>
              <option value="diterima">Diterima</option>
              <option value="berlangsung">Berlangsung</option>
              <option value="selesai">Selesai</option>
            </select>
          </div>

          <div className="tableContainer">
            <div className="table">
              <div className="tableHeader">
                <div>Siswa</div>
                <div>Guru Pembimbing</div>
                <div>DUDI</div>
                <div>Periode</div>
                <div>Status</div>
                <div>Nilai</div>
                <div>Aksi</div>
              </div>
              {currentData.length > 0 ? (
                currentData.map((item) => (
                  <div key={item.id} className="tableRow">
                    <div>
                      <b>{item.nama_siswa}</b>
                      <p className="smallText">{item.nis}</p>
                      <p className="smallText">{item.kelas} - {item.jurusan}</p>
                    </div>
                    <div>
                      <b>{item.nama_guru}</b>
                      <p className="smallText">{item.nip}</p>
                    </div>
                    <div>
                      <b>{item.nama_dudi}</b>
                      <p className="smallText">{item.alamat_dudi}</p>
                      <p className="smallText">{item.pj_dudi}</p>
                    </div>
                    <div>
                      <p className="smallText">{item.tanggal_mulai}</p>
                      <p className="smallText">s/d</p>
                      <p className="smallText">{item.tanggal_selesai}</p>
                    </div>
                    <div>
                      <span className={`statusBadge ${item.status}`}>
                        {item.status}
                      </span>
                    </div>
                    <div>
                      {item.status === "selesai" ? (
                        <span className="nilaiBadge">
                          {item.nilai_akhir ? item.nilai_akhir : "Belum dinilai"}
                        </span>
                      ) : (
                        "-"
                      )}
                    </div>
                    <div className="aksi">
                      <FaEdit
                        className="editIcon"
                        onClick={() => handleEdit(item)}
                      />
                      <FaTrash
                        className="trashIcon"
                        onClick={() => setShowConfirm(item.id)}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <div className="emptyState">
                  <p>Tidak ada data magang</p>
                </div>
              )}
            </div>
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

      {showFormTambah && (
        <FormTambah
          siswaList={siswaList}
          guruList={guruList}
          dudiList={dudiList}
          onClose={() => setShowFormTambah(false)}
          onSuccess={() => {
            setShowFormTambah(false);
            fetchData();
            setNotification({
              message: "Data berhasil ditambahkan",
              show: true,
            });
          }}
        />
      )}

      {showFormEdit && selectedMagang && (
        <FormEdit
          magang={selectedMagang}
          onClose={() => {
            setShowFormEdit(false);
            setSelectedMagang(null);
          }}
          onSuccess={() => {
            setShowFormEdit(false);
            setSelectedMagang(null);
            fetchData();
            setNotification({
              message: "Data berhasil diperbarui",
              show: true,
            });
          }}
        />
      )}
    </div>
  );
};

const FormTambah: React.FC<{
  siswaList: Siswa[];
  guruList: Guru[];
  dudiList: Dudi[];
  onClose: () => void;
  onSuccess: () => void;
}> = ({ siswaList, guruList, dudiList, onClose, onSuccess }) => {
  const [siswaId, setSiswaId] = useState("");
  const [guruId, setGuruId] = useState("");
  const [dudiId, setDudiId] = useState("");
  const [tanggalMulai, setTanggalMulai] = useState("");
  const [tanggalSelesai, setTanggalSelesai] = useState("");
  const [status, setStatus] = useState("pending");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newData = {
      siswa_id: parseInt(siswaId),
      guru_id: parseInt(guruId),
      dudi_id: parseInt(dudiId),
      tanggal_mulai: tanggalMulai,
      tanggal_selesai: tanggalSelesai,
      status,
    };

    fetch("http://localhost:5000/api/magang", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newData),
    })
      .then((res) => res.json())
      .then(() => {
        onSuccess();
      })
      .catch((err) => {
        console.error("Submit error:", err);
        alert("Gagal menambahkan data");
      });
  };

  return (
    <div className="modalOverlay" onClick={onClose}>
      <div className="formBox" onClick={(e) => e.stopPropagation()}>
        <div className="formHeader">
          <div>
            <h2 className="formTitle">Tambah Data Siswa Magang</h2>
            <p className="formSubtitle">
              Masukkan informasi data magang siswa baru dengan lengkap
            </p>
          </div>
          <button className="closeBtn" onClick={onClose}>
            <FaTimes size={24} color="#fff" />
          </button>
        </div>

        <form className="formContent" onSubmit={handleSubmit}>
          <div className="formSection">
            <h4 className="formSectionTitle">Siswa & Pembimbing</h4>
            <div className="formRow">
              <div className="formGroup">
                <label className="formLabel">Nama Siswa *</label>
                <select
                  className="formSelect"
                  value={siswaId}
                  onChange={(e) => setSiswaId(e.target.value)}
                  required
                >
                  <option value="">-- Pilih Siswa --</option>
                  {siswaList.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nama} - {s.nis}
                    </option>
                  ))}
                </select>
              </div>

              <div className="formGroup">
                <label className="formLabel">Guru Pembimbing *</label>
                <select
                  className="formSelect"
                  value={guruId}
                  onChange={(e) => setGuruId(e.target.value)}
                  required
                >
                  <option value="">-- Pilih Guru Pembimbing --</option>
                  {guruList.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.nama} - {g.nip}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="formSection">
            <h4 className="formSectionTitle">Tempat Magang</h4>
            <div className="formGroup">
              <label className="formLabel">Dunia Usaha / Dunia Industri (DUDI) *</label>
              <select
                className="formSelect"
                value={dudiId}
                onChange={(e) => setDudiId(e.target.value)}
                required
              >
                <option value="">-- Pilih DUDI --</option>
                {dudiList.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.nama_perusahaan}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="formSection">
            <h4 className="formSectionTitle">Periode & Status Magang</h4>
            <div className="formRow">
              <div className="formGroup">
                <label className="formLabel">Tanggal Mulai *</label>
                <input
                  type="date"
                  className="formInput"
                  value={tanggalMulai}
                  onChange={(e) => setTanggalMulai(e.target.value)}
                  required
                />
              </div>

              <div className="formGroup">
                <label className="formLabel">Tanggal Selesai *</label>
                <input
                  type="date"
                  className="formInput"
                  value={tanggalSelesai}
                  onChange={(e) => setTanggalSelesai(e.target.value)}
                  required
                />
              </div>

              <div className="formGroup">
                <label className="formLabel">Status *</label>
                <select
                  className="formSelect"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  required
                >
                  <option value="pending">Pending</option>
                  <option value="diterima">Diterima</option>
                  <option value="berlangsung">Berlangsung</option>
                  <option value="selesai">Selesai</option>
                </select>
              </div>
            </div>
          </div>

          <div className="formFooter">
            <button type="button" className="btnFormCancel" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btnFormSubmit">
              Simpan Data
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const FormEdit: React.FC<{
  magang: SiswaMagang;
  onClose: () => void;
  onSuccess: () => void;
}> = ({ magang, onClose, onSuccess }) => {
  const [tanggalMulai, setTanggalMulai] = useState(magang.tanggal_mulai);
  const [tanggalSelesai, setTanggalSelesai] = useState(magang.tanggal_selesai);
  const [status, setStatus] = useState(magang.status);
  const [nilaiAkhir, setNilaiAkhir] = useState(magang.nilai_akhir?.toString() || "");

  const handleUpdate = () => {
    const updatedData = {
      tanggal_mulai: tanggalMulai,
      tanggal_selesai: tanggalSelesai,
      status,
      nilai_akhir: nilaiAkhir ? parseFloat(nilaiAkhir) : null,
    };

    fetch(`http://localhost:5000/api/magang/${magang.id}`, {
      method: "PUT",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    })
      .then((res) => res.json())
      .then(() => {
        onSuccess();
      })
      .catch((err) => {
        console.error("Update error:", err);
        alert("Gagal memperbarui data");
      });
  };

  const isNilaiDisabled = status !== "selesai";

  return (
    <div className="modalOverlay" onClick={onClose}>
      <div className="formBox" onClick={(e) => e.stopPropagation()}>
        <div className="formHeader">
          <div>
            <h2 className="formTitle">Edit Data Siswa Magang</h2>
            <p className="formSubtitle">Perbarui informasi data magang siswa</p>
          </div>
          <button className="closeBtn" onClick={onClose}>
            <FaTimes size={24} color="#fff" />
          </button>
        </div>

        <div className="formContent">
          <div className="formSection">
            <h4 className="formSectionTitle">Informasi Siswa (Read-only)</h4>
            <div className="infoGrid">
              <div className="infoItem">
                <span className="infoLabel">Nama Siswa:</span>
                <span className="infoValue">{magang.nama_siswa}</span>
              </div>
              <div className="infoItem">
                <span className="infoLabel">Guru Pembimbing:</span>
                <span className="infoValue">{magang.nama_guru}</span>
              </div>
              <div className="infoItem">
                <span className="infoLabel">Tempat Magang (DUDI):</span>
                <span className="infoValue">{magang.nama_dudi}</span>
              </div>
            </div>
          </div>

          <div className="formSection">
            <h4 className="formSectionTitle">Periode & Status</h4>
            <div className="formRow">
              <div className="formGroup">
                <label className="formLabel">Tanggal Mulai *</label>
                <input
                  type="date"
                  className={`formInput ${isNilaiDisabled ? '' : ''}`}
                  value={tanggalMulai}
                  onChange={(e) => setTanggalMulai(e.target.value)}
                />
              </div>

              <div className="formGroup">
                <label className="formLabel">Tanggal Selesai *</label>
                <input
                  type="date"
                  className="formInput"
                  value={tanggalSelesai}
                  onChange={(e) => setTanggalSelesai(e.target.value)}
                />
              </div>

              <div className="formGroup">
                <label className="formLabel">Status *</label>
                <select
                  className="formSelect"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                >
                  <option value="pending">Pending</option>
                  <option value="diterima">Diterima</option>
                  <option value="berlangsung">Berlangsung</option>
                  <option value="selesai">Selesai</option>
                </select>
              </div>
            </div>
          </div>

          <div className="formSection">
            <h4 className="formSectionTitle">Penilaian</h4>
            <div className="formGroup">
              <label className="formLabel">Nilai Akhir</label>
              <input
                type="number"
                className={`formInput ${isNilaiDisabled ? 'inputDisabled' : ''}`}
                value={nilaiAkhir}
                onChange={(e) => setNilaiAkhir(e.target.value)}
                disabled={isNilaiDisabled}
                placeholder="Masukkan nilai 0-100"
                min="0"
                max="100"
              />
              <p className="helperText">
                {isNilaiDisabled ? (
                  <span className="errorText">
                    Nilai hanya dapat diisi setelah status magang selesai
                  </span>
                ) : (
                  <span className="successText">
                    Anda dapat mengisi nilai akhir
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="formFooter">
            <button type="button" className="btnFormCancel" onClick={onClose}>
              Batal
            </button>
            <button type="button" className="btnFormSubmit" onClick={handleUpdate}>
              Update Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MagangGuru; 