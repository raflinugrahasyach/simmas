import React, { useState } from "react";
import {
  FileText,
  Calendar,
  X,
  Save,
  AlertCircle,
} from "lucide-react";

const TambahJurnal: React.FC = () => {
  const [tanggal, setTanggal] = useState("");
  const [kegiatan, setKegiatan] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ tanggal, kegiatan, file });
    alert("Jurnal berhasil disimpan!");
  };

  const handleClose = () => {
    if (confirm("Batalkan penambahan jurnal?")) {
      alert("Form akan ditutup");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div style={styles.container}>
      <style>{`
        @media (min-width: 1400px) {
          .content { padding: 3.5rem 4rem !important; }
          .header { padding: 2.5rem 4rem !important; }
          .formGrid { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; }
        }
        
        @media (min-width: 1200px) and (max-width: 1399px) {
          .content { padding: 3rem !important; }
          .formGrid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        }
        
        @media (min-width: 769px) and (max-width: 1199px) {
          .formGrid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        }
        
        @media (max-width: 768px) {
          .mainCard { margin: 1rem !important; }
          .header { padding: 1.5rem !important; }
          .content { padding: 1.5rem !important; }
          .headerContent { flex-direction: column; align-items: flex-start !important; gap: 1rem !important; }
          .closeBtn { position: relative !important; top: 0 !important; right: 0 !important; }
          .formActions { flex-direction: column !important; }
          .formGrid { display: flex !important; flex-direction: column !important; }
        }
        
        @media (max-width: 480px) {
          .mainCard { margin: 0.5rem !important; border-radius: 12px !important; }
          .title { font-size: 22px !important; }
          .subtitle { font-size: 13px !important; }
          .sectionTitle { font-size: 17px !important; }
        }
        
        .submitBtn { transition: all 0.3s ease; }
        .submitBtn:hover { background: #1d4ed8 !important; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3); }
        .submitBtn:active { transform: translateY(0); }
        
        .cancelBtn { transition: all 0.3s ease; }
        .cancelBtn:hover { background: #dc2626 !important; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3); }
        .cancelBtn:active { transform: translateY(0); }
        
        .closeBtn { transition: all 0.3s ease; }
        .closeBtn:hover { background: rgba(255,255,255,0.3) !important; transform: scale(1.05); }
        .closeBtn:active { transform: scale(0.95); }
        
        input, textarea { transition: all 0.2s ease; }
        input:focus, textarea:focus { border-color: #3b82f6 !important; box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1) !important; outline: none; }
        
        .fileInput:hover { border-color: #3b82f6 !important; }
        
        * { box-sizing: border-box; }
      `}</style>
      <div style={styles.mainCard} className="mainCard">
        {/* Header */}
        <div style={styles.header} className="header">
          <div style={styles.headerContent} className="headerContent">
            <div style={{flex: 1}}>
              <h2 style={styles.title} className="title">Tambah Jurnal Harian</h2>
              <p style={styles.subtitle} className="subtitle">
                Isi formulir untuk menambahkan jurnal harian magang
              </p>
            </div>
            <button style={styles.closeBtn} className="closeBtn" onClick={handleClose}>
              <X size={24} color="#fff" />
            </button>
          </div>
        </div>

        <div style={styles.content} className="content">
          {/* Info Box */}
          <div style={styles.infoBox}>
            <AlertCircle size={20} color="#3b82f6" />
            <p style={styles.infoText}>
              Pastikan semua data yang Anda masukkan sudah benar sebelum menyimpan jurnal.
            </p>
          </div>

          <div style={styles.divider}></div>

          {/* Form Grid - Tanggal & File */}
          <div className="formGrid" style={styles.formGridContainer}>
            {/* Form Tanggal */}
            <div style={styles.section}>
              <div style={styles.sectionHeaderIcon}>
                <Calendar size={24} color="#3b82f6" />
                <h3 style={styles.sectionTitle} className="sectionTitle">Tanggal Kegiatan</h3>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Pilih Tanggal</label>
                <input
                  type="date"
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  style={styles.input}
                />
              </div>
            </div>

            {/* Form Upload File */}
            <div style={styles.section}>
              <div style={styles.sectionHeaderIcon}>
                <FileText size={24} color="#10b981" />
                <h3 style={styles.sectionTitle} className="sectionTitle">Dokumentasi (Opsional)</h3>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Upload File Dokumentasi</label>
                <div style={styles.fileInputWrapper} className="fileInput">
                  <input
                    type="file"
                    onChange={handleFileChange}
                    style={styles.fileInput}
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  />
                  {file && (
                    <p style={styles.fileName}>
                      File: <strong>{file.name}</strong>
                    </p>
                  )}
                </div>
                <p style={styles.helperText}>Format: PDF, DOC, DOCX, JPG, PNG (Max 5MB)</p>
              </div>
            </div>
          </div>

          {/* Form Kegiatan */}
          <div style={styles.section}>
            <div style={styles.sectionHeaderIcon}>
              <FileText size={24} color="#3b82f6" />
              <h3 style={styles.sectionTitle} className="sectionTitle">Kegiatan Hari Ini</h3>
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Deskripsi Kegiatan</label>
              <textarea
                value={kegiatan}
                onChange={(e) => setKegiatan(e.target.value)}
                placeholder="Tuliskan kegiatan yang Anda lakukan hari ini secara detail..."
                style={styles.textarea}
                rows={6}
              />
              <p style={styles.helperText}>Minimal 50 karakter. Saat ini: {kegiatan.length} karakter</p>
            </div>
          </div>

          <div style={styles.divider}></div>

          {/* Form Actions */}
          <div style={styles.formActions} className="formActions">
            <button type="button" style={styles.cancelBtn} className="cancelBtn" onClick={handleClose}>
              <X size={18} />
              <span>Batal</span>
            </button>
            <button type="button" style={styles.submitBtn} className="submitBtn" onClick={handleSubmit}>
              <Save size={18} />
              <span>Simpan Jurnal</span>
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
  width: "100vw",         // full lebar viewport
  background: "linear-gradient(135deg, #1e3a8a, #3b82f6, #60a5fa)",
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-start",
  padding: "2rem",
  boxSizing: "border-box",
  overflowX: "hidden",    // cegah scroll horizontal
},

  mainCard: {
    background: "#fff",
    borderRadius: "16px",
    width: "50%",
    boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
    overflow: "hidden",
  },
  header: {
    background: "linear-gradient(135deg, #1e40af, #3b82f6)",
    color: "#fff",
    padding: "2rem 2.5rem",
  },
  headerContent: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "1rem",
  },
  closeBtn: {
    background: "rgba(255,255,255,0.2)",
    border: "none",
    borderRadius: "10px",
    padding: "0.5rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  title: { margin: 0, fontSize: "28px", fontWeight: "700" },
  subtitle: { margin: "0.5rem 0 0 0", fontSize: "15px", opacity: 0.9 },

  content: { padding: "2.5rem" },
  
  infoBox: {
    background: "#eff6ff",
    border: "1px solid #bfdbfe",
    borderRadius: "12px",
    padding: "1rem 1.5rem",
    display: "flex",
    gap: "1rem",
    alignItems: "flex-start",
    marginBottom: "2rem",
  },
  infoText: {
    margin: 0,
    fontSize: "14px",
    color: "#1e40af",
    lineHeight: 1.6,
  },

  section: { marginBottom: "2.5rem" },
  sectionHeaderIcon: { display: "flex", gap: "0.75rem", alignItems: "center", marginBottom: "1rem" },
  sectionTitle: { margin: 0, fontSize: "20px", fontWeight: "700", color: "#1e293b" },

  divider: { height: "1px", background: "#e5e7eb", margin: "2rem 0" },

  formGridContainer: {
    display: "block",
  },

  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  label: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#374151",
    marginBottom: "0.25rem",
  },
  input: {
    padding: "0.75rem 1rem",
    fontSize: "15px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    background: "#fff",
  },
  textarea: {
    padding: "0.75rem 1rem",
    fontSize: "15px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    background: "#fff",
    fontFamily: "inherit",
    resize: "vertical",
  },
  helperText: {
    margin: 0,
    fontSize: "13px",
    color: "#6b7280",
  },
  fileInputWrapper: {
    border: "2px dashed #d1d5db",
    borderRadius: "8px",
    padding: "1.5rem",
    background: "#f9fafb",
    textAlign: "center" as const,
  },
  fileInput: {
    width: "100%",
    padding: "0.5rem",
    fontSize: "14px",
  },
  fileName: {
    marginTop: "0.75rem",
    fontSize: "14px",
    color: "#374151",
  },

  formActions: {
    display: "flex",
    gap: "1rem",
    justifyContent: "flex-end",
    paddingTop: "1rem",
  },
  submitBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "0.875rem 2rem",
    display: "flex",
    gap: "0.5rem",
    alignItems: "center",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "15px",
  },
  cancelBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "0.875rem 2rem",
    display: "flex",
    gap: "0.5rem",
    alignItems: "center",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "15px",
  },
};

export default TambahJurnal;