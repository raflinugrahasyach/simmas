import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";
import {
  FaSchool,
  FaBuilding,
  FaUsers,
  FaCog,
  FaUser,
  FaSearch,
  FaFilter,
  FaEdit,
  FaTrash,
  FaEnvelope,
  FaUserCheck,
  FaShieldAlt,
  FaGraduationCap,
  FaBook,
  FaPlus,
  FaExclamationTriangle,
  FaTimes,
  FaLock,
  FaUserCircle,
  FaChalkboardTeacher,
  FaSignOutAlt,
} from "react-icons/fa";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

type User = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "guru" | "siswa" | "dudi";
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
};

type DeleteModal = {
  show: boolean;
  userId: number | null;
  userName: string;
};

const ManajementAdmin: React.FC = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeMenu, setActiveMenu] = useState("users");
  const [showUserMenu, setShowUserMenu] = useState(false);
  
  const userMenuRef = useRef<HTMLDivElement>(null);
  
  const [deleteModal, setDeleteModal] = useState<DeleteModal>({
    show: false,
    userId: null,
    userName: "",
  });
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  
  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  
  // Form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    password: "",
    confirmPassword: "",
    email_verified_at: "",
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  
  const rowsPerPage = 5;

  useEffect(() => {
    fetchUsers();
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

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:5000/api/users");
      if (!res.ok) throw new Error("Gagal mengambil data users");
      const data: User[] = await res.json();
      setUsers(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  const validateForm = (isEdit: boolean = false) => {
    const errors: { [key: string]: string } = {};
    if (!form.name.trim()) errors.name = "Nama wajib diisi";
    if (!form.email.trim()) errors.email = "Email wajib diisi";
    if (!form.role.trim()) errors.role = "Role wajib diisi";
    
    if (!isEdit) {
      if (!form.password.trim()) errors.password = "Password wajib diisi";
      else if (form.password.length < 6) errors.password = "Password minimal 6 karakter";
      if (form.password !== form.confirmPassword) errors.confirmPassword = "Password tidak cocok";
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      role: "",
      password: "",
      confirmPassword: "",
      email_verified_at: "",
    });
    setFormErrors({});
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const payload = {
        name: form.name,
        email: form.email,
        role: form.role,
        password: form.password,
        email_verified_at: form.email_verified_at || null,
      };

      const res = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Gagal menambahkan user");

      alert("User berhasil ditambahkan!");
      setShowAddModal(false);
      resetForm();
      fetchUsers();
    } catch (err: any) {
      alert(err.message || "Gagal menambahkan user");
    }
  };

  const openEdit = (user: User) => {
    setEditingUser(user);
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
      password: "",
      confirmPassword: "",
      email_verified_at: user.email_verified_at || "",
    });
    setFormErrors({});
    setShowEditModal(true);
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser || !validateForm(true)) return;

    try {
      const payload = {
        name: form.name,
        email: form.email,
        role: form.role,
        email_verified_at: form.email_verified_at || null,
      };

      const res = await fetch(`http://localhost:5000/api/users/${editingUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Gagal memperbarui user");

      alert("User berhasil diperbarui!");
      setShowEditModal(false);
      setEditingUser(null);
      resetForm();
      fetchUsers();
    } catch (err: any) {
      alert(err.message || "Gagal memperbarui user");
    }
  };

  const handleDeleteClick = (userId: number, userName: string) => {
    setDeleteModal({ show: true, userId, userName });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.userId) return;
    
    try {
      const res = await fetch(`http://localhost:5000/api/users/${deleteModal.userId}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Gagal menghapus user");

      alert("User berhasil dihapus!");
      setDeleteModal({ show: false, userId: null, userName: "" });
      fetchUsers();
    } catch (err: any) {
      alert(err.message || "Gagal menghapus user");
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.role.toLowerCase().includes(searchQuery.toLowerCase());

    const matchRole = roleFilter === "all" || user.role === roleFilter;
    return matchSearch && matchRole;
  });

  const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentRows = filteredUsers.slice(startIndex, startIndex + rowsPerPage);

  const getInitials = (name: string) => name.charAt(0).toUpperCase();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return { icon: <FaShieldAlt />, text: "Admin", color: "#7c3aed" };
      case "guru":
        return { icon: <FaGraduationCap />, text: "Guru", color: "#2563eb" };
      case "siswa":
        return { icon: <FaBook />, text: "Siswa", color: "#0ea5e9" };
      case "dudi":
        return { icon: <FaBuilding />, text: "DUDI", color: "#059669" };
      default:
        return { icon: <FaUser />, text: role, color: "#6b7280" };
    }
  };

  return (
    <div className="layout">
      {/* Delete Modal */}
      {deleteModal.show && (
        <div style={styles.modalOverlay}>
          <div style={styles.deleteModalContent}>
            <div style={styles.modalIcon}>
              <FaExclamationTriangle style={{ fontSize: "48px", color: "#dc2626" }} />
            </div>
            <h3 style={{ margin: "1rem 0", fontSize: "20px" }}>Hapus User</h3>
            <p style={{ color: "#6b7280", marginBottom: "1.5rem" }}>
              Apakah Anda yakin ingin menghapus user <b>{deleteModal.userName}</b>? 
              Tindakan ini tidak dapat dibatalkan.
            </p>
            <div style={styles.modalButtons}>
              <button style={styles.btnCancel} onClick={() => setDeleteModal({ show: false, userId: null, userName: "" })}>
                Batal
              </button>
              <button style={styles.btnDelete} onClick={handleDeleteConfirm}>
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div style={modalOverlayStyle}>
          <div style={modalContainerStyle}>
            <div style={modalHeaderStyle}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <FaUserCircle style={{ fontSize: "32px" }} />
                <h2 style={modalTitleStyle}>Tambah User Baru</h2>
              </div>
              <button onClick={() => { setShowAddModal(false); resetForm(); }} style={closeButtonStyle}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleAdd} style={formStyle}>
              <div style={sectionStyle}>
                <div style={formGroupStyle}>
                  <label style={labelStyle}>Nama Lengkap *</label>
                  <div style={inputWrapperStyle}>
                    <FaUser style={iconStyle} />
                    <input type="text" placeholder="Masukkan nama lengkap" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputWithIconStyle} />
                  </div>
                  {formErrors.name && <p style={errorTextStyle}>{formErrors.name}</p>}
                </div>

                <div style={formGroupStyle}>
                  <label style={labelStyle}>Email *</label>
                  <div style={inputWrapperStyle}>
                    <FaEnvelope style={iconStyle} />
                    <input type="email" placeholder="user@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputWithIconStyle} />
                  </div>
                  {formErrors.email && <p style={errorTextStyle}>{formErrors.email}</p>}
                </div>

                <div style={formGroupStyle}>
                  <label style={labelStyle}>Role *</label>
                  <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} style={selectStyle}>
                    <option value="">Pilih role</option>
                    <option value="admin">Admin</option>
                    <option value="guru">Guru</option>
                    <option value="siswa">Siswa</option>
                    <option value="dudi">DUDI</option>
                  </select>
                  {formErrors.role && <p style={errorTextStyle}>{formErrors.role}</p>}
                </div>

                <div style={formGroupStyle}>
                  <label style={labelStyle}>Password *</label>
                  <div style={inputWrapperStyle}>
                    <FaLock style={iconStyle} />
                    <input type={showPassword ? "text" : "password"} placeholder="Minimal 6 karakter" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} style={inputWithIconStyle} />
                    <span style={togglePasswordStyle} onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
                    </span>
                  </div>
                  {formErrors.password && <p style={errorTextStyle}>{formErrors.password}</p>}
                </div>

                <div style={formGroupStyle}>
                  <label style={labelStyle}>Konfirmasi Password *</label>
                  <div style={inputWrapperStyle}>
                    <FaLock style={iconStyle} />
                    <input type={showConfirmPassword ? "text" : "password"} placeholder="Ulangi password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} style={inputWithIconStyle} />
                    <span style={togglePasswordStyle} onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                      {showConfirmPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
                    </span>
                  </div>
                  {formErrors.confirmPassword && <p style={errorTextStyle}>{formErrors.confirmPassword}</p>}
                </div>

                <div style={formGroupStyle}>
                  <label style={labelStyle}>Email Verification</label>
                  <select value={form.email_verified_at} onChange={(e) => setForm({ ...form, email_verified_at: e.target.value })} style={selectStyle}>
                    <option value="">Unverified</option>
                    <option value={new Date().toISOString()}>Verified</option>
                  </select>
                </div>
              </div>

              <div style={footerStyle}>
                <button type="button" onClick={() => { setShowAddModal(false); resetForm(); }} style={btnCancelStyle}>Batal</button>
                <button type="submit" style={btnSubmitStyle}>Simpan Data</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && editingUser && (
        <div style={modalOverlayStyle}>
          <div style={modalContainerStyle}>
            <div style={modalHeaderStyle}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <FaUserCircle style={{ fontSize: "32px" }} />
                <h2 style={modalTitleStyle}>Edit User</h2>
              </div>
              <button onClick={() => { setShowEditModal(false); setEditingUser(null); resetForm(); }} style={closeButtonStyle}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleEdit} style={formStyle}>
              <div style={sectionStyle}>
                <div style={formGroupStyle}>
                  <label style={labelStyle}>Nama Lengkap *</label>
                  <div style={inputWrapperStyle}>
                    <FaUser style={iconStyle} />
                    <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputWithIconStyle} />
                  </div>
                  {formErrors.name && <p style={errorTextStyle}>{formErrors.name}</p>}
                </div>

                <div style={formGroupStyle}>
                  <label style={labelStyle}>Email *</label>
                  <div style={inputWrapperStyle}>
                    <FaEnvelope style={iconStyle} />
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputWithIconStyle} />
                  </div>
                  {formErrors.email && <p style={errorTextStyle}>{formErrors.email}</p>}
                </div>

                <div style={formGroupStyle}>
                  <label style={labelStyle}>Role *</label>
                  <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} style={selectStyle}>
                    <option value="">Pilih role</option>
                    <option value="admin">Admin</option>
                    <option value="guru">Guru</option>
                    <option value="siswa">Siswa</option>
                    <option value="dudi">DUDI</option>
                  </select>
                  {formErrors.role && <p style={errorTextStyle}>{formErrors.role}</p>}
                </div>

                <div style={formGroupStyle}>
                  <label style={labelStyle}>Email Verification</label>
                  <select value={form.email_verified_at} onChange={(e) => setForm({ ...form, email_verified_at: e.target.value })} style={selectStyle}>
                    <option value="">Unverified</option>
                    <option value={new Date().toISOString()}>Verified</option>
                  </select>
                </div>
              </div>

              <div style={footerStyle}>
                <button type="button" onClick={() => { setShowEditModal(false); setEditingUser(null); resetForm(); }} style={btnCancelStyle}>Batal</button>
                <button type="submit" style={btnSubmitStyle}>Perbarui Data</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Sidebar */}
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
          <h2>Manajemen User</h2>
          <p>Kelola data pengguna sistem SIMMAS</p>

          <div style={styles.headerSection}>
            <div style={styles.headerLeft}>
              <div style={styles.usersIconWrapper}>
                <FaUsers style={{ fontSize: "24px", color: "#2563eb" }} />
              </div>
              <b style={{ fontSize: "18px" }}>Daftar User</b>
            </div>
            <button style={styles.btnAdd} onClick={() => setShowAddModal(true)}>
              <FaPlus style={{ marginRight: "8px" }} />
              Tambah User
            </button>
          </div>

          <div style={styles.searchFilterSection}>
            <div style={styles.searchWrapper}>
              <FaSearch style={styles.searchIcon} />
              <input
                type="text"
                placeholder="Cari nama, email atau role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={styles.searchInput}
              />
            </div>
            <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <FaFilter style={{ color: "#6b7280" }} />
              <div style={{ position: "relative" }}>
                <button style={styles.filterDropdown} onClick={() => setShowRoleDropdown(!showRoleDropdown)}>
                  {roleFilter === "all" ? "Semua Role" : getRoleBadge(roleFilter).text}
                  <span style={{ marginLeft: "8px" }}>▼</span>
                </button>
                {showRoleDropdown && (
                  <div style={styles.dropdownMenu}>
                    {["all", "admin", "guru", "siswa", "dudi"].map((role) => (
                      <div
                        key={role}
                        style={styles.dropdownItem}
                        onClick={() => {
                          setRoleFilter(role);
                          setShowRoleDropdown(false);
                        }}
                      >
                        {role === "all" ? "Semua Role" : getRoleBadge(role).text}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {loading && <div style={{ textAlign: "center", padding: "2rem" }}>Loading...</div>}
          {error && <div style={{ color: "red", padding: "1rem" }}>{error}</div>}

          {!loading && !error && (
            <>
              <div style={styles.tableWrapper}>
                <div style={styles.tableHeader}>
                  <div style={styles.colUser}><b>User</b></div>
                  <div style={styles.colEmail}><b>Email & Verifikasi</b></div>
                  <div style={styles.colRole}><b>Role</b></div>
                  <div style={styles.colDate}><b>Terdaftar</b></div>
                  <div style={styles.colAction}><b>Aksi</b></div>
                </div>
                <div style={styles.divider}></div>

                {currentRows.map((user) => {
                  const roleBadge = getRoleBadge(user.role);
                  return (
                    <div key={user.id}>
                      <div style={styles.tableRow}>
                        <div style={styles.colUser}>
                          <div style={styles.userCell}>
                            <div style={styles.avatar}>{getInitials(user.name)}</div>
                            <div>
                              <b style={{ fontSize: "14px" }}>{user.name}</b>
                              <p style={{ margin: "2px 0 0 0", fontSize: "12px", color: "#6b7280" }}>ID: {user.id}</p>
                            </div>
                          </div>
                        </div>
                        <div style={styles.colEmail}>
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
                            <FaEnvelope style={{ color: "#6b7280", fontSize: "12px" }} />
                            <span style={{ fontSize: "14px", color: "#374151" }}>{user.email}</span>
                          </div>
                          {user.email_verified_at && (
                            <div style={styles.verifiedBadge}>
                              <FaUserCheck style={{ fontSize: "12px" }} />
                              <span>Verified</span>
                            </div>
                          )}
                        </div>
                        <div style={styles.colRole}>
                          <div style={{ ...styles.roleBadge, backgroundColor: roleBadge.color }}>
                            {roleBadge.icon}
                            <span>{roleBadge.text}</span>
                          </div>
                        </div>
                        <div style={styles.colDate}>
                          <span style={{ fontSize: "14px", color: "#374151" }}>{formatDate(user.created_at)}</span>
                        </div>
                        <div style={styles.colAction}>
                          <button style={styles.btnIcon} onClick={() => openEdit(user)}>
                            <FaEdit style={{ color: "#2563eb" }} />
                          </button>
                          <button style={styles.btnIcon} onClick={() => handleDeleteClick(user.id, user.name)}>
                            <FaTrash style={{ color: "#dc2626" }} />
                          </button>
                        </div>
                      </div>
                      <div style={styles.divider}></div>
                    </div>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <div style={styles.pagination}>
                  <button style={styles.btnPage} disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)}>{"<"}</button>
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i + 1}
                      style={currentPage === i + 1 ? { ...styles.btnPage, ...styles.activePage } : styles.btnPage}
                      onClick={() => setCurrentPage(i + 1)}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button style={styles.btnPage} disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)}>{">"}</button>
                </div>
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
};

// Main Layout Styles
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
  
  // Delete Modal
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  deleteModalContent: {
    background: "#fff",
    borderRadius: "12px",
    padding: "2rem",
    maxWidth: "400px",
    width: "90%",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  },
  modalIcon: {
    marginBottom: "1rem",
  },
  modalButtons: {
    display: "flex",
    gap: "1rem",
    justifyContent: "center",
  },
  btnCancel: {
    flex: 1,
    background: "#fff",
    color: "#374151",
    border: "1px solid #e5e7eb",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },
  btnDelete: {
    flex: 1,
    background: "#dc2626",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },
  
  // Sidebar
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
  
  // Main Content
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
  
  // Header Section
  headerSection: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1.5rem",
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  usersIconWrapper: {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    background: "#eff6ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  btnAdd: {
    background: "linear-gradient(90deg, #2563eb, #3b82f6)",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
  },
  
  // Search & Filter
  searchFilterSection: {
    display: "flex",
    gap: "1rem",
    marginBottom: "1.5rem",
    alignItems: "center",
  },
  searchWrapper: {
    position: "relative",
    flex: 1,
    maxWidth: "400px",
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
  filterDropdown: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    minWidth: "150px",
  },
  dropdownMenu: {
    position: "absolute",
    top: "calc(100% + 4px)",
    left: 0,
    right: 0,
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    zIndex: 10,
  },
  dropdownItem: {
    padding: "10px 16px",
    cursor: "pointer",
    fontSize: "14px",
    transition: "0.2s",
  },
  
  // Table
  tableWrapper: {
    background: "#fff",
    borderRadius: "12px",
    padding: "1.5rem",
    border: "1px solid #e5e7eb",
  },
  tableHeader: {
    display: "grid",
    gridTemplateColumns: "2fr 2fr 1.5fr 1.5fr 1fr",
    gap: "1rem",
    fontSize: "14px",
    color: "#374151",
    marginBottom: "1rem",
  },
  tableRow: {
    display: "grid",
    gridTemplateColumns: "2fr 2fr 1.5fr 1.5fr 1fr",
    gap: "1rem",
    alignItems: "center",
    padding: "1rem 0",
  },
  colUser: {
    display: "flex",
    alignItems: "center",
  },
  colEmail: {},
  colRole: {},
  colDate: {},
  colAction: {
    display: "flex",
    gap: "0.5rem",
  },
  
  // Table Elements
  userCell: {
    display: "flex",
    gap: "1rem",
    alignItems: "center",
  },
  avatar: {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #2563eb, #3b82f6)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    fontWeight: "bold",
  },
  verifiedBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    background: "#16a34a",
    color: "#fff",
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: "600",
  },
  roleBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    color: "#fff",
    padding: "6px 12px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "600",
  },
  btnIcon: {
    background: "transparent",
    border: "1px solid #e5e7eb",
    padding: "8px",
    borderRadius: "6px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  divider: {
    height: "1px",
    background: "#e5e7eb",
  },
  
  // Pagination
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

// Modal Styles (Add/Edit Forms)
const modalOverlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0, 0, 0, 0.5)",
  backdropFilter: "blur(8px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
  padding: "2rem",
};

const modalContainerStyle: React.CSSProperties = {
  background: "#fff",
  borderRadius: "16px",
  maxWidth: "600px",
  width: "100%",
  maxHeight: "90vh",
  overflow: "auto",
  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
};

const modalHeaderStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)",
  color: "#fff",
  padding: "1.5rem 2rem",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const modalTitleStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "20px",
  fontWeight: "700",
};

const closeButtonStyle: React.CSSProperties = {
  background: "transparent",
  border: "none",
  color: "#fff",
  fontSize: "24px",
  cursor: "pointer",
  padding: "0.5rem",
};

// Form Styles
const formStyle: React.CSSProperties = {
  padding: 0,
};

const sectionStyle: React.CSSProperties = {
  padding: "1.5rem 2rem",
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
};

const formGroupStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
};

const labelStyle: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: "500",
  marginBottom: "0.5rem",
  color: "#374151",
};

const inputWrapperStyle: React.CSSProperties = {
  position: "relative",
  display: "flex",
  alignItems: "center",
};

const iconStyle: React.CSSProperties = {
  position: "absolute",
  left: "16px",
  color: "#6b7280",
  fontSize: "16px",
  pointerEvents: "none",
};

const inputWithIconStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 16px 12px 48px",
  border: "2px solid #e5e7eb",
  borderRadius: "8px",
  fontSize: "15px",
  boxSizing: "border-box",
};

const togglePasswordStyle: React.CSSProperties = {
  position: "absolute",
  right: "16px",
  cursor: "pointer",
  color: "#6b7280",
  fontSize: "18px",
};

const selectStyle: React.CSSProperties = {
  padding: "12px 16px",
  border: "2px solid #e5e7eb",
  borderRadius: "8px",
  fontSize: "15px",
  background: "#fff",
  width: "100%",
  boxSizing: "border-box",
};

const errorTextStyle: React.CSSProperties = {
  color: "#ef4444",
  fontSize: "13px",
  marginTop: "0.5rem",
  margin: "0.5rem 0 0 0",
};

const footerStyle: React.CSSProperties = {
  padding: "1.5rem 2rem",
  display: "flex",
  justifyContent: "flex-end",
  gap: "1rem",
  background: "#f9fafb",
};

const btnCancelStyle: React.CSSProperties = {
  padding: "12px 32px",
  border: "2px solid #d1d5db",
  borderRadius: "8px",
  background: "#fff",
  cursor: "pointer",
  fontSize: "15px",
  fontWeight: "500",
};

const btnSubmitStyle: React.CSSProperties = {
  padding: "12px 32px",
  border: "none",
  borderRadius: "8px",
  background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)",
  color: "#fff",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "15px",
};

export default ManajementAdmin;