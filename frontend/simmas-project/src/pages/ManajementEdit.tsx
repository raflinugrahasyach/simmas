import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaUserCircle, FaEnvelope, FaUser } from "react-icons/fa";
import "../styles/Login.css"; // pakai style login biar konsisten

const ManajemenEdit = () => {
  const { id } = useParams(); // ambil id dari URL
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [emailVerified, setEmailVerified] = useState("Unverified");
  const [error, setError] = useState("");

  // load data user berdasarkan id
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/users/${id}`);
        if (!res.ok) throw new Error("Gagal mengambil data user");

        const data = await res.json();
        setName(data.name || "");
        setEmail(data.email || "");
        setRole(data.role || "");
        setEmailVerified(data.emailVerified || "Unverified");
      } catch (err: any) {
        setError(err.message);
      }
    };
    fetchUser();
  }, [id]);

  const isFormValid = name.trim() !== "" && email.trim() !== "" && role.trim() !== "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) {
      setError("Lengkapi semua data dengan benar.");
      return;
    }
    setError("");

    const payload = {
      name,
      email,
      role,
      emailVerified,
    };

    console.log("Data update:", payload);

    try {
      const res = await fetch(`http://localhost:5000/api/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Gagal mengupdate user");

      navigate("/manajemen-admin");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box animate-slide-down">
        <div className="icon-wrapper">
          <FaUserCircle className="user-icon" />
        </div>

        <h2>Edit User</h2>
        <p className="subtitle">*Update informasi user sesuai kebutuhan.</p>

        <form onSubmit={handleSubmit}>
          {/* Nama Lengkap */}
          <div className="input-group">
            <label>Nama Lengkap</label>
            <div className="input-wrapper">
              <FaUser className="input-icon" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama lengkap"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="input-group">
            <label>Email</label>
            <div className="input-wrapper">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Contoh: user@email.com"
                required
              />
            </div>
          </div>

          {/* Role */}
          <div className="input-group">
            <label>Role</label>
            <div className="input-wrapper">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "10px 35px 10px 10px",
                  borderRadius: 6,
                  border: "none",
                }}
              >
                <option value="">Pilih role</option>
                <option value="admin">Admin</option>
                <option value="guru">Guru</option>
                <option value="siswa">Siswa</option>
              </select>
            </div>
          </div>

          {/* Email Verification */}
          <div className="input-group">
            <label>Email Verification</label>
            <div className="input-wrapper">
              <select
                value={emailVerified}
                onChange={(e) => setEmailVerified(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 35px 10px 10px",
                  borderRadius: 6,
                  border: "none",
                }}
              >
                <option value="Unverified">Unverified</option>
                <option value="Verified">Verified</option>
              </select>
            </div>
          </div>

          {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}

          {/* Buttons */}
          <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
            <button
              type="button"
              className="login-btn"
              style={{ background: "#fff", color: "#333" }}
              onClick={() => navigate("/manajemen-admin")}
            >
              Batal
            </button>
            <button
              type="submit"
              className="login-btn"
              style={{
                background: isFormValid
                  ? "linear-gradient(90deg, #2563eb, #3b82f6)"
                  : "#9ca3af",
                cursor: isFormValid ? "pointer" : "not-allowed",
              }}
              disabled={!isFormValid}
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ManajemenEdit;
