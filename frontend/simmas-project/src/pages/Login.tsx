import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaEnvelope, FaLock } from "react-icons/fa";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import "../styles/Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        throw new Error("Gagal login, periksa kembali email & password");
      }

      const data = await res.json();
      console.log("Login response:", data);

      // Simpan token kalau ada
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      // Redirect berdasarkan role
      if (data.user && data.user.role) {
        const role = data.user.role.toLowerCase();
        
        switch (role) {
          case "admin":
            navigate("/admin-dashboard");
            break;
          case "guru":
            navigate("/guru-dashboard");
            break;
          case "siswa":
            navigate("/siswa-dashboard");
            break;
          default:
            // Fallback jika role tidak dikenali
            navigate("/admin-dashboard");
        }
      } else {
        // Jika tidak ada role, redirect ke admin dashboard
        navigate("/admin-dashboard");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Terjadi kesalahan saat login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box animate-slide-down">
        {/* Logo User */}
        <div className="icon-wrapper">
          <FaUserCircle className="user-icon" />
        </div>

        <h2>Welcome Back</h2>
        <p className="subtitle">Sign in to your account</p>

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="input-group">
            <label>Email Address</label>
            <div className="input-wrapper">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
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
                placeholder="Enter your password"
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

          {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* Signup link */}
        <p className="signup-text">
          Don't have an account?{" "}
          <a href="/register" className="link">
            Sign up
          </a>
        </p>

        {/* Terms & Policy */}
        <p className="terms-text">
          By signing in, you agree to our{" "}
          <a href="#" className="link">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="link">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;