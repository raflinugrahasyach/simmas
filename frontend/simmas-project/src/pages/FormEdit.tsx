import React, { useState, useEffect } from "react";

type MagangData = {
  id: number;
  siswa: string;
  guru: string;
  dudi: string;
  tanggalMulai: string;
  tanggalSelesai: string;
  status: string;
  nilaiAkhir?: number;
};

const FormEdit: React.FC = () => {
  const [originalData] = useState<MagangData>({
    id: 1,
    siswa: "Budi Santoso",
    guru: "Pak Ahmad",
    dudi: "PT Maju Jaya",
    tanggalMulai: "2025-01-15",
    tanggalSelesai: "2025-06-15",
    status: "aktif",
    nilaiAkhir: undefined,
  });

  const [tanggalMulai, setTanggalMulai] = useState("");
  const [tanggalSelesai, setTanggalSelesai] = useState("");
  const [status, setStatus] = useState("");
  const [nilaiAkhir, setNilaiAkhir] = useState("");

  useEffect(() => {
    setTanggalMulai(originalData.tanggalMulai);
    setTanggalSelesai(originalData.tanggalSelesai);
    setStatus(originalData.status);
    setNilaiAkhir(originalData.nilaiAkhir?.toString() || "");
  }, [originalData]);

  const handleUpdate = () => {
    const updatedData = {
      id: originalData.id,
      siswa: originalData.siswa,
      guru: originalData.guru,
      dudi: originalData.dudi,
      tanggalMulai,
      tanggalSelesai,
      status,
      nilaiAkhir: nilaiAkhir ? parseFloat(nilaiAkhir) : undefined,
    };

    console.log("Data diupdate:", updatedData);
    alert("Data berhasil diperbarui!");
  };

  const handleCancel = () => {
    if (confirm("Batalkan perubahan?")) {
      setTanggalMulai(originalData.tanggalMulai);
      setTanggalSelesai(originalData.tanggalSelesai);
      setStatus(originalData.status);
      setNilaiAkhir(originalData.nilaiAkhir?.toString() || "");
    }
  };

  const isNilaiDisabled = status !== "selesai";

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <div style={styles.header}>
          <h2 style={styles.title}>Edit Data Siswa Magang</h2>
          <p style={styles.subtitle}>Perbarui informasi data magang siswa</p>
        </div>

        <div style={styles.formContent}>
          {/* Info Siswa */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>📋 Informasi Siswa (Read-only)</h4>
            <div style={styles.infoGrid}>
              <div style={styles.infoItem}>
                <span style={styles.infoLabel}>Nama Siswa:</span>
                <span style={styles.infoValue}>{originalData.siswa}</span>
              </div>
              <div style={styles.infoItem}>
                <span style={styles.infoLabel}>Guru Pembimbing:</span>
                <span style={styles.infoValue}>{originalData.guru}</span>
              </div>
              <div style={styles.infoItem}>
                <span style={styles.infoLabel}>Tempat Magang (DUDI):</span>
                <span style={styles.infoValue}>{originalData.dudi}</span>
              </div>
            </div>
          </div>

          {/* Periode & Status */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>📅 Periode & Status</h4>
            <div style={styles.row}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Tanggal Mulai *</label>
                <input
                  type="date"
                  style={styles.input}
                  value={tanggalMulai}
                  onChange={(e) => setTanggalMulai(e.target.value)}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Tanggal Selesai *</label>
                <input
                  type="date"
                  style={styles.input}
                  value={tanggalSelesai}
                  onChange={(e) => setTanggalSelesai(e.target.value)}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Status *</label>
                <select
                  style={styles.select}
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="aktif">Aktif</option>
                  <option value="selesai">Selesai</option>
                </select>
              </div>
            </div>
          </div>

          {/* Penilaian */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>📊 Penilaian</h4>
            <div style={styles.formGroup}>
              <label style={styles.label}>Nilai Akhir</label>
              <input
                type="number"
                style={{
                  ...styles.input,
                  ...(isNilaiDisabled ? styles.inputDisabled : {}),
                }}
                value={nilaiAkhir}
                onChange={(e) => setNilaiAkhir(e.target.value)}
                disabled={isNilaiDisabled}
                placeholder="Masukkan nilai 0-100"
                min="0"
                max="100"
              />
              <p style={styles.helperText}>
                {isNilaiDisabled ? (
                  <span style={{ color: "#ef4444" }}>
                    ⚠️ Nilai hanya dapat diisi setelah status magang selesai
                  </span>
                ) : (
                  <span style={{ color: "#10b981" }}>
                    ✓ Anda dapat mengisi nilai akhir
                  </span>
                )}
              </p>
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
              onClick={handleUpdate}
            >
              Update Data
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
    background:
      "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%)",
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
    maxWidth: "1400px", // ✅ full desktop
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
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
    marginBottom: "1.5rem",
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", // ✅ responsif
    gap: "1.5rem",
    background: "#f9fafb",
    padding: "1.5rem",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
  },
  infoItem: {
    display: "flex",
    flexDirection: "column",
    gap: "0.3rem",
  },
  infoLabel: {
    fontSize: "13px",
    color: "#6b7280",
    fontWeight: "500",
  },
  infoValue: {
    fontSize: "15px",
    color: "#1f2937",
    fontWeight: "600",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", // ✅ responsif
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
  input: {
    padding: "12px 16px",
    border: "2px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "15px",
  },
  inputDisabled: {
    background: "#f3f4f6",
    color: "#9ca3af",
    cursor: "not-allowed",
  },
  select: {
    padding: "12px 16px",
    border: "2px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "15px",
    background: "#fff",
  },
  helperText: {
    fontSize: "13px",
    marginTop: "0.5rem",
  },
  footer: {
    padding: "2rem",
    display: "flex",
    justifyContent: "flex-end",
    gap: "1rem",
    flexWrap: "wrap", // ✅ tombol tetap rapi di HP
    background: "#f9fafb",
  },
  btnCancel: {
    padding: "12px 32px",
    border: "2px solid #d1d5db",
    borderRadius: "8px",
    background: "#fff",
    cursor: "pointer",
  },
  btnSubmit: {
    padding: "12px 32px",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600",
  },
};

export default FormEdit;
