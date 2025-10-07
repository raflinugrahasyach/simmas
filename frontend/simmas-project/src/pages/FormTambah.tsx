import React, { useState, useEffect } from "react";

type User = {
  id: number;
  name: string;
  role: "siswa" | "guru" | "dudi";
};

const FormTambah: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [siswaId, setSiswaId] = useState("");
  const [guruId, setGuruId] = useState("");
  const [dudiId, setDudiId] = useState("");
  const [tanggalMulai, setTanggalMulai] = useState("");
  const [tanggalSelesai, setTanggalSelesai] = useState("");
  const [status, setStatus] = useState("pending");

  useEffect(() => {
    const dummyUsers: User[] = [
      { id: 1, name: "Budi Santoso", role: "siswa" },
      { id: 2, name: "Siti Aminah", role: "siswa" },
      { id: 3, name: "Pak Ahmad", role: "guru" },
      { id: 4, name: "Bu Rina", role: "guru" },
      { id: 5, name: "PT Maju Jaya", role: "dudi" },
      { id: 6, name: "CV Kreatif", role: "dudi" },
    ];
    setUsers(dummyUsers);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newData = {
      siswa_id: siswaId,
      guru_id: guruId,
      dudi_id: dudiId,
      tanggal_mulai: tanggalMulai,
      tanggal_selesai: tanggalSelesai,
      status,
    };

    console.log("Data dikirim:", newData);
    alert("Data berhasil ditambahkan!");
  };

  const handleCancel = () => {
    if (confirm("Batalkan pengisian form?")) {
      setSiswaId("");
      setGuruId("");
      setDudiId("");
      setTanggalMulai("");
      setTanggalSelesai("");
      setStatus("pending");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <div style={styles.header}>
          <h2 style={styles.title}>Tambah Data Siswa Magang</h2>
          <p style={styles.subtitle}>
            Masukkan informasi data magang siswa baru dengan lengkap
          </p>
        </div>

        <form style={styles.formContent} onSubmit={handleSubmit}>
          {/* Siswa & Pembimbing */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>📚 Siswa & Pembimbing</h4>
            <div style={styles.row}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Nama Siswa *</label>
                <select
                  style={styles.select}
                  value={siswaId}
                  onChange={(e) => setSiswaId(e.target.value)}
                  required
                >
                  <option value="">-- Pilih Siswa --</option>
                  {users
                    .filter((u) => u.role === "siswa")
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Guru Pembimbing *</label>
                <select
                  style={styles.select}
                  value={guruId}
                  onChange={(e) => setGuruId(e.target.value)}
                  required
                >
                  <option value="">-- Pilih Guru Pembimbing --</option>
                  {users
                    .filter((u) => u.role === "guru")
                    .map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.name}
                      </option>
                    ))}
                </select>
              </div>
            </div>
          </div>

          {/* DUDI */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>🏢 Tempat Magang</h4>
            <div style={styles.formGroup}>
              <label style={styles.label}>Dunia Usaha / Dunia Industri (DUDI) *</label>
              <select
                style={styles.select}
                value={dudiId}
                onChange={(e) => setDudiId(e.target.value)}
                required
              >
                <option value="">-- Pilih DUDI --</option>
                {users
                  .filter((u) => u.role === "dudi")
                  .map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          {/* Periode & Status */}
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>📅 Periode & Status Magang</h4>
            <div style={styles.row}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Tanggal Mulai *</label>
                <input
                  type="date"
                  style={styles.input}
                  value={tanggalMulai}
                  onChange={(e) => setTanggalMulai(e.target.value)}
                  required
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Tanggal Selesai *</label>
                <input
                  type="date"
                  style={styles.input}
                  value={tanggalSelesai}
                  onChange={(e) => setTanggalSelesai(e.target.value)}
                  required
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Status *</label>
                <select
                  style={styles.select}
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  required
                >
                  <option value="pending">Pending</option>
                  <option value="aktif">Aktif</option>
                  <option value="selesai"> Selesai</option>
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
            <button type="submit" style={styles.btnSubmit}>
              Simpan Data
            </button>
          </div>
        </form>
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
    maxWidth: "1400px", // ✅ full desktop tapi ada batas biar enak dibaca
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
    marginBottom: "1.5rem",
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
  select: {
    padding: "12px 16px",
    border: "2px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "15px",
    background: "#fff",
  },
  footer: {
    padding: "2rem",
    display: "flex",
    justifyContent: "flex-end",
    gap: "1rem",
    flexWrap: "wrap", // ✅ tombol tetap rapi kalau layar kecil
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

export default FormTambah;
