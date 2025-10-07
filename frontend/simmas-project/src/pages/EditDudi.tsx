import React, { useState, useEffect } from "react";
import { FaBuilding, FaMapMarkerAlt, FaPhone, FaEnvelope, FaUser } from "react-icons/fa";

const EditDudi: React.FC = () => {
  // Simulasi ID dari URL params
  const id = "1"; // Dalam implementasi asli, gunakan useParams dari react-router-dom
  
  const [formData, setFormData] = useState({
    nama_perusahaan: "",
    alamat: "",
    telepon: "",
    email: "",
    penanggung_jawab: "",
    status: "Aktif",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const fetchDudi = async () => {
      try {
        // Simulasi data untuk preview
        const dummyData = {
          nama_perusahaan: "PT Maju Jaya",
          alamat: "Jl. Raya Industri No. 123, Jakarta",
          telepon: "021-12345678",
          email: "info@majujaya.com",
          penanggung_jawab: "Budi Santoso",
          status: "Aktif",
        };
        
        // Dalam implementasi asli, gunakan fetch ke API
        // const res = await fetch(`http://localhost:5000/api/dudi/${id}`);
        // const data = await res.json();
        
        setFormData({
          nama_perusahaan: dummyData.nama_perusahaan || "",
          alamat: dummyData.alamat || "",
          telepon: dummyData.telepon || "",
          email: dummyData.email || "",
          penanggung_jawab: dummyData.penanggung_jawab || "",
          status: dummyData.status || "Aktif",
        });
      } catch (error) {
        console.error("Gagal mengambil data DUDI:", error);
      }
    };
    fetchDudi();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let newErrors: { [key: string]: string } = {};
    if (!formData.nama_perusahaan) newErrors.nama_perusahaan = "Nama perusahaan wajib diisi";
    if (!formData.alamat) newErrors.alamat = "Alamat wajib diisi";
    if (!formData.telepon) newErrors.telepon = "Telepon wajib diisi";
    if (!formData.email) newErrors.email = "Email wajib diisi";
    if (!formData.penanggung_jawab) newErrors.penanggung_jawab = "Penanggung jawab wajib diisi";
    return newErrors;
  };

  const handleSubmit = async () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/dudi/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        alert("Data DUDI berhasil diperbarui!");
      } else {
        alert("Gagal memperbarui data DUDI!");
      }
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan server.");
    }
  };

  const handleCancel = () => {
    if (window.confirm("Batalkan perubahan?")) {
      // Dalam implementasi asli, gunakan navigate(-1) atau history.back()
      console.log("Kembali ke halaman sebelumnya");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <div style={styles.header}>
          <h2 style={styles.title}>Edit DUDI</h2>
          <p style={styles.subtitle}>
            Perbarui informasi yang diperlukan
          </p>
        </div>

        <div style={styles.formContent}>
          {/* Informasi Perusahaan */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>🏢 Informasi Perusahaan</h4>
            <div style={styles.row}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Nama Perusahaan *</label>
                <div style={styles.inputWrapper}>
                  <FaBuilding style={styles.icon} />
                  <input
                    type="text"
                    name="nama_perusahaan"
                    placeholder="Masukkan nama perusahaan"
                    value={formData.nama_perusahaan}
                    onChange={handleChange}
                    style={styles.inputWithIcon}
                  />
                </div>
                {errors.nama_perusahaan && (
                  <p style={styles.errorText}>{errors.nama_perusahaan}</p>
                )}
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Alamat *</label>
                <div style={styles.inputWrapper}>
                  <FaMapMarkerAlt style={styles.icon} />
                  <input
                    type="text"
                    name="alamat"
                    placeholder="Masukkan alamat lengkap"
                    value={formData.alamat}
                    onChange={handleChange}
                    style={styles.inputWithIcon}
                  />
                </div>
                {errors.alamat && <p style={styles.errorText}>{errors.alamat}</p>}
              </div>
            </div>
          </div>

          {/* Informasi Kontak */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>📞 Informasi Kontak</h4>
            <div style={styles.row}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Telepon *</label>
                <div style={styles.inputWrapper}>
                  <FaPhone style={styles.icon} />
                  <input
                    type="text"
                    name="telepon"
                    placeholder="Contoh: 021-12345678"
                    value={formData.telepon}
                    onChange={handleChange}
                    style={styles.inputWithIcon}
                  />
                </div>
                {errors.telepon && <p style={styles.errorText}>{errors.telepon}</p>}
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Email *</label>
                <div style={styles.inputWrapper}>
                  <FaEnvelope style={styles.icon} />
                  <input
                    type="email"
                    name="email"
                    placeholder="Contoh: info@perusahaan.com"
                    value={formData.email}
                    onChange={handleChange}
                    style={styles.inputWithIcon}
                  />
                </div>
                {errors.email && <p style={styles.errorText}>{errors.email}</p>}
              </div>
            </div>
          </div>

          {/* Penanggung Jawab & Status */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>👤 Penanggung Jawab & Status</h4>
            <div style={styles.row}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Penanggung Jawab *</label>
                <div style={styles.inputWrapper}>
                  <FaUser style={styles.icon} />
                  <input
                    type="text"
                    name="penanggung_jawab"
                    placeholder="Nama penanggung jawab"
                    value={formData.penanggung_jawab}
                    onChange={handleChange}
                    style={styles.inputWithIcon}
                  />
                </div>
                {errors.penanggung_jawab && (
                  <p style={styles.errorText}>{errors.penanggung_jawab}</p>
                )}
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Status *</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  style={styles.select}
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Nonaktif">Nonaktif</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div style={styles.footer}>
            <button
              type="button"
              style={styles.btnCancel}
              onClick={handleCancel}
            >
              Batal
            </button>
            <button 
              type="button" 
              style={styles.btnSubmit}
              onClick={handleSubmit}
            >
              Perbarui Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: "100vh",
    width: "100vw",
    background: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "2rem",
    boxSizing: "border-box",
  },
  formBox: {
    background: "#fff",
    borderRadius: "16px",
    width: "100%",
    maxWidth: "1400px",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.2)",
    overflow: "hidden",
  },
  header: {
    background: "linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)",
    color: "#fff",
    padding: "2rem",
    textAlign: "center",
  },
  title: {
    margin: 0,
    fontSize: "28px",
    fontWeight: "700",
    marginBottom: "0.5rem",
  },
  subtitle: {
    margin: 0,
    fontSize: "15px",
    opacity: 0.9,
  },
  formContent: {
    width: "100%",
  },
  section: {
    padding: "2rem",
    borderBottom: "1px solid #e5e7eb",
  },
  sectionTitle: {
  fontSize: "18px",
  fontWeight: "600",
  margin: 0,
  marginBottom: "1.5rem",
},

  row: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmin(300px, 1fr))",
    gap: "1.5rem",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    fontSize: "14px",
    fontWeight: "500",
    marginBottom: "0.5rem",
  },
  inputWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  icon: {
    position: "absolute",
    left: "16px",
    color: "#6b7280",
    fontSize: "16px",
    pointerEvents: "none",
  },
  inputWithIcon: {
    width: "100%",
    padding: "12px 16px 12px 48px",
    border: "2px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "15px",
    boxSizing: "border-box",
  },
  select: {
    padding: "12px 16px",
    border: "2px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "15px",
    background: "#fff",
  },
  errorText: {
    color: "#ef4444",
    fontSize: "13px",
    marginTop: "0.5rem",
    margin: "0.5rem 0 0 0",
  },
  footer: {
    padding: "2rem",
    display: "flex",
    justifyContent: "flex-end",
    gap: "1rem",
    flexWrap: "wrap",
    background: "#f9fafb",
  },
  btnCancel: {
    padding: "12px 32px",
    border: "2px solid #d1d5db",
    borderRadius: "8px",
    background: "#fff",
    cursor: "pointer",
    fontSize: "15px",
  },
  btnSubmit: {
    padding: "12px 32px",
    border: "none",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "15px",
  },
};

export default EditDudi;