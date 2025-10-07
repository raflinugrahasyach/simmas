import React, { useEffect, useState } from "react";
import "../styles/AdminDudi.css"; // gunakan CSS yang sama
import {
  FaSchool,             // Logo sekolah / pendidikan
  FaChalkboardTeacher,  // Logo Dashboard
  FaCog,                // Logo Pengaturan
  FaBuilding,           // Logo DUDI
  FaUsers,              // Logo Pengguna
  FaCheckCircle,        // Status Aktif
  FaTimesCircle,        // Status Nonaktif
  FaMapMarkerAlt,       // Logo alamat/maps
  FaEnvelope,           // Logo email
  FaPhone,              // Logo telepon
  FaUser,               // Logo penanggung jawab
  FaEdit,               // Icon edit
  FaTrash,              // Icon delete
  FaPlus,               // Icon tambah DUDI
  FaSearch              // Icon search
} from "react-icons/fa";



type DudiItem = {
  id: number;
  nama_perusahaan: string;
  alamat: string;
  email?: string;
  telepon?: string;
  penanggung_jawab?: string;
  status?: "aktif" | "nonaktif" | "pending";
  studentCount?: number;
};

type Stats = {
  totalDudi?: number;
  dudiAktif?: number;
  dudiNonAktif?: number;
  totalInternsActive?: number;
};

const PAGE_SIZE = 5;

const AdminDudi: React.FC = () => {
  const [stats, setStats] = useState<Stats>({});
  const [dudiList, setDudiList] = useState<DudiItem[]>([]);
  const [filtered, setFiltered] = useState<DudiItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // search & pagination
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  // modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState<DudiItem | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ show: boolean; id?: number }>({
    show: false,
  });

  // form state
  const [form, setForm] = useState({
    nama_perusahaan: "",
    alamat: "",
    email: "",
    telepon: "",
    penanggung_jawab: "",
    status: "pending",
  });

  useEffect(() => {
    let mounted = true;
    const fetchAll = async () => {
      setLoading(true);
      setError(null);
      try {
        // fetch stats (adjust endpoint if necessary)
        const statsRes = await fetch("http://localhost:5000/api/stats");
        if (statsRes.ok) {
          const s = await statsRes.json();
          if (mounted) setStats(s);
        }

        // fetch dudi list
        const res = await fetch("http://localhost:5000/api/dudi?limit=1000");
        if (!res.ok) throw new Error("Gagal ambil data DUDI");
        const data: DudiItem[] = await res.json();
        if (mounted) {
          // ensure studentCount exists (backend may provide)
          const normalized = data.map((d) => ({
            ...d,
            studentCount: d.studentCount ?? 0,
            status: d.status ?? "pending",
          }));
          setDudiList(normalized);
          setFiltered(normalized);
        }
      } catch (err: any) {
        console.error(err);
        if (mounted) setError(err.message || "Terjadi kesalahan saat fetch");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchAll();
    return () => {
      mounted = false;
    };
  }, []);

  // search filter (client-side)
  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      setFiltered(dudiList);
      setPage(1);
      return;
    }
    const f = dudiList.filter((d) =>
      [
        d.nama_perusahaan,
        d.alamat,
        d.email,
        d.telepon,
        d.penanggung_jawab,
      ]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q))
    );
    setFiltered(f);
    setPage(1);
  }, [query, dudiList]);

  // pagination derived
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // form handlers
  const onChangeForm = (k: string, v: string) => setForm((s) => ({ ...s, [k]: v }));

  // add DUDI
  const handleAdd = async (e?: React.FormEvent) => {
    e?.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/dudi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Gagal tambah DUDI");
      const newItem: DudiItem = await res.json();
      setDudiList((s) => [newItem, ...s]);
      setShowAddModal(false);
      setForm({
        nama_perusahaan: "",
        alamat: "",
        email: "",
        telepon: "",
        penanggung_jawab: "",
        status: "pending",
      });
    } catch (err: any) {
      alert(err.message || "Gagal tambah");
    }
  };

  // open edit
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
    setShowEditModal(true);
  };

  const handleEdit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!editingItem) return;
    try {
      const res = await fetch(`http://localhost:5000/api/dudi/${editingItem.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Gagal update");
      const updated = await res.json();
      setDudiList((s) => s.map((d) => (d.id === updated.id ? updated : d)));
      setShowEditModal(false);
      setEditingItem(null);
    } catch (err: any) {
      alert(err.message || "Gagal update");
    }
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    try {
      const res = await fetch(`http://localhost:5000/api/dudi/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Gagal hapus");
      setDudiList((s) => s.filter((d) => d.id !== id));
      setConfirmDelete({ show: false });
    } catch (err: any) {
      alert(err.message || "Gagal hapus");
    }
  };

  return (
    <div className="layout">
      {/* Sidebar (same as other pages) */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <FaSchool className="logo" />
          <div>
            <h2>SIMMAS</h2>
            <p>Panel Admin</p>
          </div>
        </div>

        <nav className="menu">
          <div className={`menu-item`}><FaChalkboardTeacher /><div><b>Dashboard</b><p>Ringkasan sistem</p></div></div>
          <div className={`menu-item active`}><FaBuilding /><div><b>DUDI</b><p>Manajemen DUDI</p></div></div>
          <div className={`menu-item`}><FaUsers /><div><b>Pengguna</b><p>Manajemen user</p></div></div>
          <div className={`menu-item`}><FaCog /><div><b>Pengaturan</b><p>Konfigurasi sistem</p></div></div>
        </nav>

        <div className="sidebar-footer">
          <FaSchool />
          <div>
            <b>SMK Negeri 1 Jenangan</b>
            <p>Sistem Pelaporan v1.0</p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main">
        <header className="topbar">
          <div>
            <h2>SMK Negeri 1 Jenangan</h2>
            <p>Sistem Manajemen Magang Siswa</p>
          </div>
          <div className="user-info">
            <FaUsers className="icon" />
            <div>
              <b>Admin Sistem</b>
              <p>Admin</p>
            </div>
          </div>
        </header>

        <section className="content">
          <h2>Manajemen DUDI</h2>

          {/* summary cards */}
          <div className="cards">
            <div className="card">
              <h4>Total DUDI</h4>
              <FaBuilding className="icon-right" />
              <p className="value">{stats.totalDudi ?? dudiList.length}</p>
              <small>Perusahaan mitra</small>
            </div>
            <div className="card">
              <h4>DUDI Aktif</h4>
              <FaCheckCircle className="icon-right" />
              <p className="value">{stats.dudiAktif ?? dudiList.filter(d => d.status === "aktif").length}</p>
              <small>Perusahaan aktif</small>
            </div>
            <div className="card">
              <h4>DUDI Tidak Aktif</h4>
              <FaTimesCircle className="icon-right" />
              <p className="value">{stats.dudiNonAktif ?? dudiList.filter(d => d.status === "nonaktif").length}</p>
              <small>Perusahaan tidak aktif</small>
            </div>
            <div className="card">
              <h4>Total Siswa Magang</h4>
              <FaUsers className="icon-right" />
              <p className="value">{stats.totalInternsActive ?? dudiList.reduce((acc, d) => acc + (d.studentCount || 0), 0)}</p>
              <small>Siswa magang aktif</small>
            </div>
          </div>

          {/* list + actions */}
          <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
            <div style={{ flex: 1, background: "#fff", padding: 16, borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <FaBuilding />
                  <div>
                    <b>Daftar DUDI</b>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <div style={{ position: "relative" }}>
                    <input
                      type="text"
                      placeholder="Cari perusahaan, alamat, penanggung jawab..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      style={{
                        padding: "8px 36px 8px 12px",
                        borderRadius: 8,
                        border: "1px solid #e5e7eb",
                        width: 360,
                      }}
                    />
                    <FaSearch style={{ position: "absolute", right: 10, top: 9, color: "#9ca3af" }} />
                  </div>

                  <button
                    onClick={() => setShowAddModal(true)}
                    className="btn-primary"
                    style={{ display: "flex", gap: 8, alignItems: "center" }}
                  >
                    <FaPlus /> Tambah DUDI
                  </button>
                </div>
              </div>

              {/* table header */}
              <div style={{ display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr 1fr", gap: 12, fontWeight: 700, color: "#374151", borderBottom: "1px solid #e5e7eb", paddingBottom: 8 }}>
                <div>Perusahaan</div>
                <div>Kontak / Penanggung Jawab</div>
                <div style={{ textAlign: "right" }}>Status</div>
                <div style={{ textAlign: "right" }}>Siswa Magang</div>
                <div style={{ textAlign: "right" }}>Aksi</div>
              </div>

              {/* list rows */}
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
                      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}><FaEnvelope /> <span style={{ fontSize: 13 }}>{d.email || "-"}</span></div>
                      </div>
                      <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 8 }}>
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}><FaPhone /> <span style={{ fontSize: 13 }}>{d.telepon || "-"}</span></div>
                      </div>
                      <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 8 }}>
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}><FaUser /> <span style={{ fontSize: 13 }}>{d.penanggung_jawab || "-"}</span></div>
                      </div>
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

              {/* pagination */}
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, alignItems: "center", marginTop: 12 }}>
                <button className="btn-page" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>{"<"}</button>
                {Array.from({ length: totalPages }).map((_, i) => {
                  const idx = i + 1;
                  return (
                    <button
                      key={idx}
                      className={`btn-page ${page === idx ? "active-page" : ""}`}
                      onClick={() => setPage(idx)}
                    >
                      {idx}
                    </button>
                  );
                })}
                <button className="btn-page" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>{">"}</button>
              </div>
            </div>
          </div>

          {/* Add Modal */}
          {showAddModal && (
            <div className="modal-overlay">
              <div className="modal">
                <h3>Tambah DUDI</h3>
                <form onSubmit={handleAdd}>
                  <label>Nama Perusahaan</label>
                  <input value={form.nama_perusahaan} onChange={(e) => onChangeForm("nama_perusahaan", e.target.value)} required />
                  <label>Alamat</label>
                  <input value={form.alamat} onChange={(e) => onChangeForm("alamat", e.target.value)} required />
                  <label>Email</label>
                  <input value={form.email} onChange={(e) => onChangeForm("email", e.target.value)} />
                  <label>Telepon</label>
                  <input value={form.telepon} onChange={(e) => onChangeForm("telepon", e.target.value)} />
                  <label>Penanggung Jawab</label>
                  <input value={form.penanggung_jawab} onChange={(e) => onChangeForm("penanggung_jawab", e.target.value)} />
                  <label>Status</label>
                  <select value={form.status} onChange={(e) => onChangeForm("status", e.target.value)}>
                    <option value="aktif">aktif</option>
                    <option value="nonaktif">nonaktif</option>
                    <option value="pending">pending</option>
                  </select>

                  <div style={{ display: "flex", gap: 8, marginTop: 12, justifyContent: "flex-end" }}>
                    <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>Close</button>
                    <button type="submit" className="btn-primary">Simpan</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Edit Modal */}
          {showEditModal && editingItem && (
            <div className="modal-overlay">
              <div className="modal">
                <h3>Edit DUDI</h3>
                <form onSubmit={handleEdit}>
                  <label>Nama Perusahaan</label>
                  <input value={form.nama_perusahaan} onChange={(e) => onChangeForm("nama_perusahaan", e.target.value)} required />
                  <label>Alamat</label>
                  <input value={form.alamat} onChange={(e) => onChangeForm("alamat", e.target.value)} required />
                  <label>Email</label>
                  <input value={form.email} onChange={(e) => onChangeForm("email", e.target.value)} />
                  <label>Telepon</label>
                  <input value={form.telepon} onChange={(e) => onChangeForm("telepon", e.target.value)} />
                  <label>Penanggung Jawab</label>
                  <input value={form.penanggung_jawab} onChange={(e) => onChangeForm("penanggung_jawab", e.target.value)} />
                  <label>Status</label>
                  <select value={form.status} onChange={(e) => onChangeForm("status", e.target.value)}>
                    <option value="aktif">aktif</option>
                    <option value="nonaktif">nonaktif</option>
                    <option value="pending">pending</option>
                  </select>

                  <div style={{ display: "flex", gap: 8, marginTop: 12, justifyContent: "flex-end" }}>
                    <button type="button" className="btn-secondary" onClick={() => { setShowEditModal(false); setEditingItem(null); }}>Close</button>
                    <button type="submit" className="btn-primary">Update</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Delete confirm */}
          {confirmDelete.show && (
            <div className="modal-overlay">
              <div className="modal">
                <h3>Konfirmasi Hapus</h3>
                <p>Yakin ingin menghapus data DUDI ini?</p>
                <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 12 }}>
                  <button className="btn-secondary" onClick={() => setConfirmDelete({ show: false })}>Batal</button>
                  <button className="btn-danger" onClick={() => handleDelete(confirmDelete.id)}>Delete</button>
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
