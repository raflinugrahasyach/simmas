import React, { useState, useEffect } from "react";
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
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

type User = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "guru" | "siswa";
  verified: boolean;
  createdAt: string;
};

type DeleteModal = {
  show: boolean;
  userId: number | null;
  userName: string;
};

const ManajemenAdmin: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteModal, setDeleteModal] = useState<DeleteModal>({
    show: false,
    userId: null,
    userName: "",
  });
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const rowsPerPage = 5;
  const navigate = useNavigate();

  useEffect(() => {
    const dummyUsers: User[] = [
      {
        id: 1,
        name: "Ahmad Zulkifli",
        email: "ahmad.zulkifli@smk.ac.id",
        role: "admin",
        verified: true,
        createdAt: "2025-01-15",
      },
      {
        id: 2,
        name: "Siti Nurhaliza",
        email: "siti.nurhaliza@smk.ac.id",
        role: "guru",
        verified: true,
        createdAt: "2025-01-20",
      },
      {
        id: 3,
        name: "Budi Santoso",
        email: "budi.santoso@smk.ac.id",
        role: "siswa",
        verified: true,
        createdAt: "2025-02-01",
      },
      {
        id: 4,
        name: "Rina Wijaya",
        email: "rina.wijaya@smk.ac.id",
        role: "guru",
        verified: true,
        createdAt: "2025-02-05",
      },
      {
        id: 5,
        name: "Dimas Pratama",
        email: "dimas.pratama@smk.ac.id",
        role: "siswa",
        verified: true,
        createdAt: "2025-02-10",
      },
      {
        id: 6,
        name: "Lestari Putri",
        email: "lestari.putri@smk.ac.id",
        role: "siswa",
        verified: true,
        createdAt: "2025-02-12",
      },
      {
        id: 7,
        name: "Joko Widodo",
        email: "joko.widodo@smk.ac.id",
        role: "guru",
        verified: true,
        createdAt: "2025-02-15",
      },
    ];

    setUsers(dummyUsers);
  }, []);

  const handleDeleteClick = (userId: number, userName: string) => {
    setDeleteModal({
      show: true,
      userId,
      userName,
    });
  };

  const handleDeleteConfirm = () => {
    if (deleteModal.userId) {
      setUsers((prev) => prev.filter((user) => user.id !== deleteModal.userId));
      setDeleteModal({ show: false, userId: null, userName: "" });
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModal({ show: false, userId: null, userName: "" });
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

  const getInitials = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return {
          icon: <FaShieldAlt />,
          text: "Admin",
          color: "#7c3aed",
        };
      case "guru":
        return {
          icon: <FaGraduationCap />,
          text: "Guru",
          color: "#2563eb",
        };
      case "siswa":
        return {
          icon: <FaBook />,
          text: "Siswa",
          color: "#0ea5e9",
        };
      default:
        return {
          icon: <FaUser />,
          text: role,
          color: "#6b7280",
        };
    }
  };

  return (
    <div style={styles.layout}>
      {/* Delete Modal */}
      {deleteModal.show && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <div style={styles.modalIcon}>
              <FaExclamationTriangle style={{ fontSize: "48px", color: "#dc2626" }} />
            </div>
            <h3 style={{ margin: "1rem 0", fontSize: "20px" }}>Hapus User</h3>
            <p style={{ color: "#6b7280", marginBottom: "1.5rem" }}>
              Apakah Anda yakin ingin menghapus user <b>{deleteModal.userName}</b>? 
              Tindakan ini tidak dapat dibatalkan.
            </p>
            <div style={styles.modalButtons}>
              <button style={styles.btnCancel} onClick={handleDeleteCancel}>
                Batal
              </button>
              <button style={styles.btnDelete} onClick={handleDeleteConfirm}>
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <FaSchool style={{ fontSize: "24px", color: "#2563eb" }} />
          <div>
            <h2 style={{ margin: 0, fontSize: "18px" }}>SIMMAS</h2>
            <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
              Panel Admin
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
            <FaUsers />
            <div>
              <b>Manajemen User</b>
              <p style={{ margin: 0, fontSize: "12px", color: "#fff" }}>
                Kelola pengguna
              </p>
            </div>
          </div>
          <div style={styles.menuItem}>
            <FaBuilding />
            <div>
              <b>DUDI</b>
              <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                Manajemen DUDI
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
              <b>Admin Sistem</b>
              <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                Admin
              </p>
            </div>
          </div>
        </div>

        <div style={styles.content}>
          <h2 style={{ marginBottom: "1.5rem" }}>Manajemen User</h2>

          {/* Header Section */}
          <div style={styles.headerSection}>
            <div style={styles.headerLeft}>
              <div style={styles.usersIconWrapper}>
                <FaUsers style={{ fontSize: "24px", color: "#2563eb" }} />
              </div>
              <b style={{ fontSize: "18px" }}>Daftar User</b>
            </div>
            <button style={styles.btnAdd}>
              <FaPlus style={{ marginRight: "8px" }} />
              Tambah User
            </button>
          </div>

          {/* Search & Filter Section */}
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
                <button
                  style={styles.filterDropdown}
                  onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                >
                  {roleFilter === "all" ? "Semua Role" : getRoleBadge(roleFilter).text}
                  <span style={{ marginLeft: "8px" }}>▼</span>
                </button>
                {showRoleDropdown && (
                  <div style={styles.dropdownMenu}>
                    <div
                      style={styles.dropdownItem}
                      onClick={() => {
                        setRoleFilter("all");
                        setShowRoleDropdown(false);
                      }}
                    >
                      Semua Role
                    </div>
                    <div
                      style={styles.dropdownItem}
                      onClick={() => {
                        setRoleFilter("admin");
                        setShowRoleDropdown(false);
                      }}
                    >
                      Admin
                    </div>
                    <div
                      style={styles.dropdownItem}
                      onClick={() => {
                        setRoleFilter("guru");
                        setShowRoleDropdown(false);
                      }}
                    >
                      Guru
                    </div>
                    <div
                      style={styles.dropdownItem}
                      onClick={() => {
                        setRoleFilter("siswa");
                        setShowRoleDropdown(false);
                      }}
                    >
                      Siswa
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Table */}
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
                          <p style={{ margin: "2px 0 0 0", fontSize: "12px", color: "#6b7280" }}>
                            ID: {user.id}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div style={styles.colEmail}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
                        <FaEnvelope style={{ color: "#6b7280", fontSize: "12px" }} />
                        <span style={{ fontSize: "14px", color: "#374151" }}>{user.email}</span>
                      </div>
                      {user.verified && (
                        <div style={styles.verifiedBadge}>
                          <FaUserCheck style={{ fontSize: "12px" }} />
                          <span>Verified</span>
                        </div>
                      )}
                    </div>
                    <div style={styles.colRole}>
                      <div
                        style={{
                          ...styles.roleBadge,
                          backgroundColor: roleBadge.color,
                        }}
                      >
                        {roleBadge.icon}
                        <span>{roleBadge.text}</span>
                      </div>
                    </div>
                    <div style={styles.colDate}>
                      <span style={{ fontSize: "14px", color: "#374151" }}>
                        {formatDate(user.createdAt)}
                      </span>
                    </div>
                    <div style={styles.colAction}>
                      <button
                        style={styles.btnIcon}
                        onClick={() => navigate(`/manajemen-edit/${user.id}`)}
                      >
                        <FaEdit style={{ color: "#2563eb" }} />
                      </button>
                      <button
                        style={styles.btnIcon}
                        onClick={() => handleDeleteClick(user.id, user.name)}
                      >
                        <FaTrash style={{ color: "#dc2626" }} />
                      </button>
                    </div>
                  </div>
                  <div style={styles.divider}></div>
                </div>
              );
            })}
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
  modalContent: {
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

export default ManajemenAdmin;