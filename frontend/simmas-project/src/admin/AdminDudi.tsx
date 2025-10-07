import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminDudi.css";
import {
  FaSchool,
  FaChalkboardTeacher,
  FaCog,
  FaBuilding,
  FaUsers,
  FaCheckCircle,
  FaTimesCircle,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
  FaUser,
  FaEdit,
  FaTrash,
  FaPlus,
  FaSearch,
  FaTimes,
  FaSignOutAlt
} from "react-icons/fa";

type DudiItem = {
  id: number;
  user_id?: number;
  nama_perusahaan: string;
  alamat: string;
  email?: string;
  telepon?: string;
  penanggung_jawab?: string;
  status?: "aktif" | "nonaktif" | "pending";
  studentCount?: number;
  created_at?: string;
  updated_at?: string;
};

type Stats = {
  totalDudi?: number;
  dudiAktif?: number;
  dudiNonAktif?: number;
  totalInternsActive?: number;
};

const PAGE_SIZE = 5;

const AdminDudi: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats>({});
  const [dudiList, setDudiList] = useState<DudiItem[]>([]);
  const [filtered, setFiltered] = useState<DudiItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeMenu, setActiveMenu] = useState("dudi");
  const [showUserMenu, setShowUserMenu] = useState(false);
  
  const userMenuRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState<DudiItem | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ show: boolean; id?: number }>({ show: false });

  const [form, setForm] = useState({
    nama_perusahaan: "",
    alamat: "",
    email: "",
    telepon: "",
    penanggung_jawab: "",
    status: "pending",
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    fetchAllData();
  }, []);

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

  const fetchAllData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:5000/api/dudi");
      if (!res.ok) throw new Error("Gagal mengambil data DUDI");
      const data: DudiItem[] = await res.json();
      
      const normalized = data.map((d) => ({
        ...d,
        studentCount: d.studentCount ?? 0,
        status: d.status ?? "pending",
      }));
      
      setDudiList(normalized);
      setFiltered(normalized);

      const totalDudi = normalized.length;
      const dudiAktif = normalized.filter(d => d.status === "aktif").length;
      const dudiNonAktif = normalized.filter(d => d.status === "nonaktif").length;
      const totalInternsActive = normalized.reduce((acc, d) => acc + (d.studentCount || 0), 0);

      setStats({ totalDudi, dudiAktif, dudiNonAktif, totalInternsActive });
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      setFiltered(dudiList);
      setPage(1);
      return;
    }
    const f = dudiList.filter((d) =>
      [d.nama_perusahaan, d.alamat, d.email, d.telepon, d.penanggung_jawab]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q))
    );
    setFiltered(f);
    setPage(1);
  }, [query, dudiList]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!form.nama_perusahaan.trim()) errors.nama_perusahaan = "Nama perusahaan wajib diisi";
    if (!form.alamat.trim()) errors.alamat = "Alamat wajib diisi";
    if (!form.telepon.trim()) errors.telepon = "Telepon wajib diisi";
    if (!form.email.trim()) errors.email = "Email wajib diisi";
    if (!form.penanggung_jawab.trim()) errors.penanggung_jawab = "Penanggung jawab wajib diisi";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const resetForm = () => {
    setForm({
      nama_perusahaan: "",
      alamat: "",
      email: "",
      telepon: "",
      penanggung_jawab: "",
      status: "pending",
    });
    setFormErrors({});
  };

  const handleAdd = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!validateForm()) return;

    try {
      const res = await fetch("http://localhost:5000/api/dudi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Gagal menambah DUDI");
      
      alert("Data DUDI berhasil ditambahkan!");
      setShowAddModal(false);
      resetForm();
      fetchAllData();
    } catch (err: any) {
      alert(err.message || "Gagal menambah DUDI");
    }
  };

  const openEdit = (item: DudiItem) => {
    setEditingItem(item);
    setForm({
      nama_perusahaan: item.nama_perusahaan,
      alamat: item.alamat,
      email: item.email || "",
      telepon: item.telepon || "",
      penanggung_jawab: item.penanggung_jawab || "",
      status: item.status || "pending",
    });
    setFormErrors({});
    setShowEditModal(true);
  };

  const handleEdit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!editingItem || !validateForm()) return;

    try {
      const res = await fetch(`http://localhost:5000/api/dudi/${editingItem.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Gagal memperbarui DUDI");
      
      alert("Data DUDI berhasil diperbarui!");
      setShowEditModal(false);
      setEditingItem(null);
      resetForm();
      fetchAllData();
    } catch (err: any) {
      alert(err.message || "Gagal memperbarui DUDI");
    }
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    try {
      const res = await fetch(`http://localhost:5000/api/dudi/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Gagal menghapus DUDI");
      
      alert("Data DUDI berhasil dihapus!");
      setConfirmDelete({ show: false });
      fetchAllData();
    } catch (err: any) {
      alert(err.message || "Gagal menghapus DUDI");
    }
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
          <h2>Manajemen DUDI</h2>

          <div className="cards">
            <div className="card">
              <h4>Total DUDI</h4>
              <FaBuilding className="icon-right" />
              <p className="value">{stats.totalDudi ?? 0}</p>
              <small>Perusahaan mitra</small>
            </div>
            <div className="card">
              <h4>DUDI Aktif</h4>
              <FaCheckCircle className="icon-right" />
              <p className="value">{stats.dudiAktif ?? 0}</p>
              <small>Perusahaan aktif</small>
            </div>
            <div className="card">
              <h4>DUDI Tidak Aktif</h4>
              <FaTimesCircle className="icon-right" />
              <p className="value">{stats.dudiNonAktif ?? 0}</p>
              <small>Perusahaan tidak aktif</small>
            </div>
            <div className="card">
              <h4>Total Siswa Magang</h4>
              <FaUsers className="icon-right" />
              <p className="value">{stats.totalInternsActive ?? 0}</p>
              <small>Siswa magang aktif</small>
            </div>
          </div>

          <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
            <div style={{ flex: 1, background: "#fff", padding: 16, borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <FaBuilding />
                  <div><b>Daftar DUDI</b></div>
                </div>

                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <div style={{ position: "relative" }}>
                    <input
                      type="text"
                      placeholder="Cari perusahaan, alamat..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      style={{ padding: "8px 36px 8px 12px", borderRadius: 8, border: "1px solid #e5e7eb", width: 360 }}
                    />
                    <FaSearch style={{ position: "absolute", right: 10, top: 9, color: "#9ca3af" }} />
                  </div>

                  <button onClick={() => setShowAddModal(true)} className="btn-primary" style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <FaPlus /> Tambah DUDI
                  </button>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr 1fr", gap: 12, fontWeight: 700, color: "#374151", borderBottom: "1px solid #e5e7eb", paddingBottom: 8 }}>
                <div>Perusahaan</div>
                <div>Kontak / Penanggung Jawab</div>
                <div style={{ textAlign: "right" }}>Status</div>
                <div style={{ textAlign: "right" }}>Siswa Magang</div>
                <div style={{ textAlign: "right" }}>Aksi</div>
              </div>

              <div style={{ marginTop: 12 }}>
                {loading && <div className="loading">Loading DUDI...</div>}
                {error && <div style={{ color: "red" }}>{error}</div>}
                {!loading && !pageData.length && <div style={{ padding: 12 }}>Tidak ada data.</div>}

                {pageData.map((d) => (
                  <div key={d.id} style={{ display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr 1fr", gap: 12, alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f1f5f9" }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <FaBuilding style={{ fontSize: 20, color: "#2563eb" }} />
                      <div>
                        <div style={{ fontWeight: 700 }}>{d.nama_perusahaan}</div>
                        <div style={{ display: "flex", gap: 8, marginTop: 6, color: "#6b7280", fontSize: 13 }}>
                          <div style={{ display: "flex", gap: 6, alignItems: "center" }}><FaMapMarkerAlt /> <span>{d.alamat}</span></div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}><FaEnvelope /> <span style={{ fontSize: 13 }}>{d.email || "-"}</span></div>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}><FaPhone /> <span style={{ fontSize: 13 }}>{d.telepon || "-"}</span></div>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}><FaUser /> <span style={{ fontSize: 13 }}>{d.penanggung_jawab || "-"}</span></div>
                    </div>

                    <div style={{ textAlign: "right" }}>
                      <span className={`status ${d.status}`}>{d.status}</span>
                    </div>

                    <div style={{ textAlign: "right" }}>
                      <span className="badge">{d.studentCount ?? 0} siswa</span>
                    </div>

                    <div style={{ textAlign: "right", display: "flex", justifyContent: "flex-end", gap: 8 }}>
                      <button className="btn-icon" onClick={() => openEdit(d)} title="Edit"><FaEdit /></button>
                      <button className="btn-icon btn-danger" onClick={() => setConfirmDelete({ show: true, id: d.id })} title="Hapus"><FaTrash /></button>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, alignItems: "center", marginTop: 12 }}>
                <button className="btn-page" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>{"<"}</button>
                {Array.from({ length: totalPages }).map((_, i) => {
                  const idx = i + 1;
                  return <button key={idx} className={`btn-page ${page === idx ? "active-page" : ""}`} onClick={() => setPage(idx)}>{idx}</button>;
                })}
                <button className="btn-page" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>{">"}</button>
              </div>
            </div>
          </div>

          {/* Add Modal */}
          {showAddModal && (
            <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 }}>
              <div style={{ background: "#fff", borderRadius: 12, width: 500, maxWidth: "90%", maxHeight: "90vh", overflow: "auto" }}>
                <div style={{ background: "linear-gradient(90deg, #2563eb, #3b82f6)", color: "#fff", padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <FaBuilding style={{ fontSize: 24 }} />
                    <h2 style={{ margin: 0, fontSize: 20 }}>Tambah DUDI Baru</h2>
                  </div>
                  <button onClick={() => { setShowAddModal(false); resetForm(); }} style={{ background: "none", border: "none", color: "#fff", fontSize: 20, cursor: "pointer" }}>
                    <FaTimes />
                  </button>
                </div>
                <form onSubmit={handleAdd} style={{ padding: "24px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <div>
                      <label style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, display: "block" }}>Nama Perusahaan *</label>
                      <div style={{ position: "relative" }}>
                        <FaBuilding style={{ position: "absolute", left: 12, top: 12, color: "#6b7280" }} />
                        <input
                          type="text"
                          value={form.nama_perusahaan}
                          onChange={(e) => setForm({ ...form, nama_perusahaan: e.target.value })}
                          style={{ width: "100%", padding: "10px 10px 10px 36px", borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 14 }}
                        />
                      </div>
                      {formErrors.nama_perusahaan && <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{formErrors.nama_perusahaan}</p>}
                    </div>
                    <div>
                      <label style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, display: "block" }}>Alamat *</label>
                      <div style={{ position: "relative" }}>
                        <FaMapMarkerAlt style={{ position: "absolute", left: 12, top: 12, color: "#6b7280" }} />
                        <input
                          type="text"
                          value={form.alamat}
                          onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                          style={{ width: "100%", padding: "10px 10px 10px 36px", borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 14 }}
                        />
                      </div>
                      {formErrors.alamat && <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{formErrors.alamat}</p>}
                    </div>
                    <div>
                      <label style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, display: "block" }}>Email *</label>
                      <div style={{ position: "relative" }}>
                        <FaEnvelope style={{ position: "absolute", left: 12, top: 12, color: "#6b7280" }} />
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          style={{ width: "100%", padding: "10px 10px 10px 36px", borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 14 }}
                        />
                      </div>
                      {formErrors.email && <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{formErrors.email}</p>}
                    </div>
                    <div>
                      <label style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, display: "block" }}>Telepon *</label>
                      <div style={{ position: "relative" }}>
                        <FaPhone style={{ position: "absolute", left: 12, top: 12, color: "#6b7280" }} />
                        <input
                          type="text"
                          value={form.telepon}
                          onChange={(e) => setForm({ ...form, telepon: e.target.value })}
                          style={{ width: "100%", padding: "10px 10px 10px 36px", borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 14 }}
                        />
                      </div>
                      {formErrors.telepon && <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{formErrors.telepon}</p>}
                    </div>
                    <div>
                      <label style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, display: "block" }}>Penanggung Jawab *</label>
                      <div style={{ position: "relative" }}>
                        <FaUser style={{ position: "absolute", left: 12, top: 12, color: "#6b7280" }} />
                        <input
                          type="text"
                          value={form.penanggung_jawab}
                          onChange={(e) => setForm({ ...form, penanggung_jawab: e.target.value })}
                          style={{ width: "100%", padding: "10px 10px 10px 36px", borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 14 }}
                        />
                      </div>
                      {formErrors.penanggung_jawab && <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{formErrors.penanggung_jawab}</p>}
                    </div>
                    <div>
                      <label style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, display: "block" }}>Status</label>
                      <select
                        value={form.status}
                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                        style={{ width: "100%", padding: "10px", borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 14 }}
                      >
                        <option value="pending">Pending</option>
                        <option value="aktif">Aktif</option>
                        <option value="nonaktif">Nonaktif</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ padding: "16px 24px", display: "flex", justifyContent: "flex-end", gap: 8, background: "#f9fafb" }}>
                    <button type="button" onClick={() => { setShowAddModal(false); resetForm(); }} style={{ padding: "8px 24px", border: "1px solid #d1d5db", borderRadius: 8, background: "#fff", cursor: "pointer", fontSize: 14 }}>
                      Batal
                    </button>
                    <button type="submit" style={{ padding: "8px 24px", border: "none", borderRadius: 8, background: "linear-gradient(90deg, #2563eb, #3b82f6)", color: "#fff", cursor: "pointer", fontSize: 14 }}>
                      Simpan Data
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Edit Modal */}
          {showEditModal && editingItem && (
            <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 }}>
              <div style={{ background: "#fff", borderRadius: 12, width: 500, maxWidth: "90%", maxHeight: "90vh", overflow: "auto" }}>
                <div style={{ background: "linear-gradient(90deg, #2563eb, #3b82f6)", color: "#fff", padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <FaBuilding style={{ fontSize: 24 }} />
                    <h2 style={{ margin: 0, fontSize: 20 }}>Edit DUDI</h2>
                  </div>
                  <button onClick={() => { setShowEditModal(false); setEditingItem(null); resetForm(); }} style={{ background: "none", border: "none", color: "#fff", fontSize: 20, cursor: "pointer" }}>
                    <FaTimes />
                  </button>
                </div>
                <form onSubmit={handleEdit} style={{ padding: "24px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <div>
                      <label style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, display: "block" }}>Nama Perusahaan *</label>
                      <div style={{ position: "relative" }}>
                        <FaBuilding style={{ position: "absolute", left: 12, top: 12, color: "#6b7280" }} />
                        <input
                          type="text"
                          value={form.nama_perusahaan}
                          onChange={(e) => setForm({ ...form, nama_perusahaan: e.target.value })}
                          style={{ width: "100%", padding: "10px 10px 10px 36px", borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 14 }}
                        />
                      </div>
                      {formErrors.nama_perusahaan && <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{formErrors.nama_perusahaan}</p>}
                    </div>
                    <div>
                      <label style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, display: "block" }}>Alamat *</label>
                      <div style={{ position: "relative" }}>
                        <FaMapMarkerAlt style={{ position: "absolute", left: 12, top: 12, color: "#6b7280" }} />
                        <input
                          type="text"
                          value={form.alamat}
                          onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                          style={{ width: "100%", padding: "10px 10px 10px 36px", borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 14 }}
                        />
                      </div>
                      {formErrors.alamat && <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{formErrors.alamat}</p>}
                    </div>
                    <div>
                      <label style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, display: "block" }}>Email *</label>
                      <div style={{ position: "relative" }}>
                        <FaEnvelope style={{ position: "absolute", left: 12, top: 12, color: "#6b7280" }} />
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          style={{ width: "100%", padding: "10px 10px 10px 36px", borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 14 }}
                        />
                      </div>
                      {formErrors.email && <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{formErrors.email}</p>}
                    </div>
                    <div>
                      <label style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, display: "block" }}>Telepon *</label>
                      <div style={{ position: "relative" }}>
                        <FaPhone style={{ position: "absolute", left: 12, top: 12, color: "#6b7280" }} />
                        <input
                          type="text"
                          value={form.telepon}
                          onChange={(e) => setForm({ ...form, telepon: e.target.value })}
                          style={{ width: "100%", padding: "10px 10px 10px 36px", borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 14 }}
                        />
                      </div>
                      {formErrors.telepon && <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{formErrors.telepon}</p>}
                    </div>
                    <div>
                      <label style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, display: "block" }}>Penanggung Jawab *</label>
                      <div style={{ position: "relative" }}>
                        <FaUser style={{ position: "absolute", left: 12, top: 12, color: "#6b7280" }} />
                        <input
                          type="text"
                          value={form.penanggung_jawab}
                          onChange={(e) => setForm({ ...form, penanggung_jawab: e.target.value })}
                          style={{ width: "100%", padding: "10px 10px 10px 36px", borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 14 }}
                        />
                      </div>
                      {formErrors.penanggung_jawab && <p style={{ color: "red", fontSize: 12, marginTop: 4 }}>{formErrors.penanggung_jawab}</p>}
                    </div>
                    <div>
                      <label style={{ fontSize: 14, fontWeight: 500, marginBottom: 8, display: "block" }}>Status</label>
                      <select
                        value={form.status}
                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                        style={{ width: "100%", padding: "10px", borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 14 }}
                      >
                        <option value="pending">Pending</option>
                        <option value="aktif">Aktif</option>
                        <option value="nonaktif">Nonaktif</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ padding: "16px 24px", display: "flex", justifyContent: "flex-end", gap: 8, background: "#f9fafb" }}>
                    <button type="button" onClick={() => { setShowEditModal(false); setEditingItem(null); resetForm(); }} style={{ padding: "8px 24px", border: "1px solid #d1d5db", borderRadius: 8, background: "#fff", cursor: "pointer", fontSize: 14 }}>
                      Batal
                    </button>
                    <button type="submit" style={{ padding: "8px 24px", border: "none", borderRadius: 8, background: "linear-gradient(90deg, #2563eb, #3b82f6)", color: "#fff", cursor: "pointer", fontSize: 14 }}>
                      Perbarui Data
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Delete Confirmation Modal */}
          {confirmDelete.show && (
            <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 }}>
              <div style={{ background: "#fff", borderRadius: 12, padding: "24px", maxWidth: 400, width: "90%", textAlign: "center" }}>
                <FaTrash style={{ fontSize: 48, color: "#dc2626", marginBottom: 16 }} />
                <h3 style={{ fontSize: 20, margin: "16px 0" }}>Hapus DUDI</h3>
                <p style={{ color: "#6b7280", marginBottom: 24 }}>
                  Apakah Anda yakin ingin menghapus DUDI ini? Tindakan ini tidak dapat dibatalkan.
                </p>
                <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                  <button onClick={() => setConfirmDelete({ show: false })} style={{ padding: "8px 24px", border: "1px solid #d1d5db", borderRadius: 8, background: "#fff", cursor: "pointer", fontSize: 14 }}>
                    Batal
                  </button>
                  <button onClick={() => handleDelete(confirmDelete.id)} style={{ padding: "8px 24px", border: "none", borderRadius: 8, background: "#dc2626", color: "#fff", cursor: "pointer", fontSize: 14 }}>
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default AdminDudi;