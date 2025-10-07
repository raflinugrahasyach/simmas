import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import "../styles/Login.css"; // reuse style dari Login

const TambahUserBaru = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [emailVerified, setEmailVerified] = useState("Unverified");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const isFormValid =
    name.trim() !== "" &&
    email.trim() !== "" &&
    role.trim() !== "" &&
    password.trim().length >= 6 &&
    confirmPassword === password;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) {
      setError("Lengkapi semua data dengan benar.");
      return;
    }
    setError("");

    // contoh payload
    const payload = {
      name,
      email,
      role,
      password,
      emailVerified,
    };

    console.log("Data yang dikirim:", payload);

    try {
      const res = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Gagal menambahkan user baru");

      // kembali ke manajemen user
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

        <h2>Tambah User Baru</h2>
        <p className="subtitle">*Lengkapi semua informasi yang diperlukan.</p>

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
                style={{ width: "100%", padding: "10px 35px 10px 10px", borderRadius: 6, border: "none" }}
              >
                <option value="">Pilih role</option>
                <option value="admin">Admin</option>
                <option value="guru">Guru</option>
                <option value="siswa">Siswa</option>
              </select>
            </div>
          </div>

          {/* Password */}
          <div className="input-group">
            <label>Password</label>
            <div className="input-wrapper">
              <FaLock className="input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password (min. 6 karakter)"
                required
              />
              <span
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <AiFillEyeInvisible className="eye-icon" />
                ) : (
                  <AiFillEye className="eye-icon" />
                )}
              </span>
            </div>
          </div>

          {/* Konfirmasi Password */}
          <div className="input-group">
            <label>Konfirmasi Password</label>
            <div className="input-wrapper">
              <FaLock className="input-icon" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi password"
                required
              />
              <span
                className="toggle-password"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? (
                  <AiFillEyeInvisible className="eye-icon" />
                ) : (
                  <AiFillEye className="eye-icon" />
                )}
              </span>
            </div>
          </div>

          {/* Email Verification */}
          <div className="input-group">
            <label>Email Verification</label>
            <div className="input-wrapper">
              <select
                value={emailVerified}
                onChange={(e) => setEmailVerified(e.target.value)}
                style={{ width: "100%", padding: "10px 35px 10px 10px", borderRadius: 6, border: "none" }}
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

export default TambahUserBaru;
