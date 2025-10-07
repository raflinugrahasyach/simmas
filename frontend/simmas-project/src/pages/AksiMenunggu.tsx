import React, { useState, useEffect } from "react";
import {
  FileText,
  User,
  Calendar,
  Download,
  FileCheck,
  X,
  Clock,
} from "lucide-react";

type LogbookDetail = {
  id: number;
  siswa_id: number;
  tanggal: string;
  kegiatan: string;
  file: string;
  created_at: string;
  updated_at: string;
  status: string;
};

type Siswa = {
  id: number;
  nama: string;
  nis: string;
  kelas: string;
  jurusan: string;
  dudi_id: number;
};

type Dudi = {
  id: number;
  nama_perusahaan: string;
  alamat: string;
  penanggung_jawab: string;
};

const AksiMenunggu: React.FC = () => {
  const [logbook, setLogbook] = useState<LogbookDetail | null>(null);
  const [siswa, setSiswa] = useState<Siswa | null>(null);
  const [dudi, setDudi] = useState<Dudi | null>(null);

  useEffect(() => {
    const dummyLogbook: LogbookDetail = {
      id: 1,
      siswa_id: 1,
      tanggal: "2025-09-15",
      kegiatan:
        "Hari ini saya melakukan pembelajaran tentang React dan TypeScript. Saya membuat komponen form untuk input data siswa magang dan mempelajari cara menangani state management dengan hooks. Selain itu, saya juga belajar tentang TypeScript types dan interfaces untuk membuat kode yang lebih aman dan mudah dimaintain.",
      file: "dokumentasi_kegiatan_15092025.pdf",
      created_at: "2025-09-15 08:30:00",
      updated_at: "2025-09-15 14:20:00",
      status: "menunggu",
    };

    const dummySiswa: Siswa = {
      id: 1,
      nama: "Budi Santoso",
      nis: "2024001234",
      kelas: "XII RPL 1",
      jurusan: "Rekayasa Perangkat Lunak",
      dudi_id: 1,
    };

    const dummyDudi: Dudi = {
      id: 1,
      nama_perusahaan: "PT Maju Teknologi Indonesia",
      alamat: "Jl. Sudirman No. 123, Jakarta Pusat",
      penanggung_jawab: "Bapak Agus Wijaya",
    };

    setLogbook(dummyLogbook);
    setSiswa(dummySiswa);
    setDudi(dummyDudi);
  }, []);

  const handleDownload = () => {
    if (logbook?.file) {
      alert(`Mengunduh file: ${logbook.file}`);
    }
  };

  const handleClose = () => {
    if (confirm("Tutup halaman detail jurnal?")) {
      alert("Halaman akan ditutup");
    }
  };

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const formatDateTime = (dateString: string) =>
    new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  if (!logbook || !siswa || !dudi) {
    return <div style={styles.loading}>Memuat data...</div>;
  }

  return (
    <div style={styles.container}>
      <style>{`
        @media (min-width: 1400px) {
          .content { padding: 3.5rem 4rem !important; }
          .header { padding: 2.5rem 4rem !important; }
          .infoRow { grid-template-columns: 1fr 1fr !important; gap: 4rem !important; }
          .infoCard { padding: 2.5rem 3rem !important; }
          .headerSection { max-width: 600px; margin: 0 auto; }
        }
        
        @media (min-width: 1200px) and (max-width: 1399px) {
          .content { padding: 3rem !important; }
          .infoRow { grid-template-columns: 1fr 1fr !important; }
          .headerSection { max-width: 550px; margin: 0 auto; }
        }
        
        @media (min-width: 769px) and (max-width: 1199px) {
          .infoRow { grid-template-columns: 1fr 1fr !important; }
          .headerSection { max-width: 500px; margin: 0 auto; }
        }
        
        @media (max-width: 768px) {
          .mainCard { margin: 1rem !important; }
          .header { padding: 1.5rem !important; }
          .content { padding: 1.5rem !important; }
          .headerContent { flex-direction: column; align-items: flex-start !important; gap: 1rem !important; }
          .closeBtn { position: relative !important; top: 0 !important; right: 0 !important; }
          .infoRow { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
          .statusSection { flex-direction: column; align-items: flex-start !important; gap: 1rem !important; }
          .dokumentasiBox { flex-direction: column; align-items: flex-start !important; gap: 1rem !important; }
          .footer { flex-direction: column !important; }
        }
        
        @media (max-width: 480px) {
          .mainCard { margin: 0.5rem !important; border-radius: 12px !important; }
          .title { font-size: 22px !important; }
          .subtitle { font-size: 13px !important; }
          .sectionTitle { font-size: 17px !important; }
          .avatarWrapper { width: 55px !important; height: 55px !important; min-width: 55px !important; }
          .userProfile { flex-direction: column !important; align-items: center !important; text-align: center !important; }
          .companyInfo { text-align: center !important; }
        }
        
        .downloadBtn { transition: all 0.3s ease; }
        .downloadBtn:hover { background: #047857 !important; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(5, 150, 105, 0.3); }
        .downloadBtn:active { transform: translateY(0); }
        
        .closeBtn { transition: all 0.3s ease; }
        .closeBtn:hover { background: rgba(255,255,255,0.3) !important; transform: scale(1.05); }
        .closeBtn:active { transform: scale(0.95); }
        
        .kegiatanBox { transition: all 0.3s ease; }
        .kegiatanBox:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
        
        * { box-sizing: border-box; }
      `}</style>
      <div style={styles.mainCard} className="mainCard">
        {/* Header */}
        <div style={styles.header} className="header">
          <div style={styles.headerContent} className="headerContent">
            <div style={{flex: 1}}>
              <h2 style={styles.title} className="title">Detail Jurnal Harian</h2>
              <p style={styles.subtitle} className="subtitle">
                Lihat detail lengkap jurnal harian yang menunggu verifikasi
              </p>
            </div>
            <button style={styles.closeBtn} className="closeBtn" onClick={handleClose}>
              <X size={24} color="#fff" />
            </button>
          </div>
        </div>

        <div style={styles.content} className="content">
          {/* Detail Jurnal Harian */}
          <div style={styles.section}>
            <div style={styles.headerSection}>
              <div style={styles.sectionHeader}>
                <FileText size={24} color="#3b82f6" />
                <div>
                  <h3 style={styles.sectionTitle} className="sectionTitle">Detail Jurnal Harian</h3>
                  <p style={styles.dateText}>Tanggal: {formatDate(logbook.tanggal)}</p>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.divider}></div>

          {/* Info Siswa + Dudi */}
          <div style={styles.section}>
            <div style={styles.sectionHeaderIcon}>
              <User size={24} color="#3b82f6" />
              <h3 style={styles.sectionTitle} className="sectionTitle">Informasi Siswa & Tempat Magang</h3>
            </div>

            <div style={styles.infoCard}>
              <div style={styles.infoRow} className="infoRow">
                {/* Kolom kiri */}
                <div style={styles.infoColumn}>
                  <div style={styles.userProfile} className="userProfile">
                    <div style={styles.avatarWrapper} className="avatarWrapper">
                      <User size={40} color="#fff" />
                    </div>
                    <div style={styles.userInfo}>
                      <h4 style={styles.userName}>{siswa.nama}</h4>
                      <p style={styles.infoText}>NIS: {siswa.nis}</p>
                      <p style={styles.infoText}>Kelas: {siswa.kelas}</p>
                      <p style={styles.infoText}>Jurusan: {siswa.jurusan}</p>
                    </div>
                  </div>
                </div>

                {/* Kolom kanan */}
                <div style={styles.infoColumn}>
                  <div style={styles.companyInfo} className="companyInfo">
                    <h4 style={styles.companyName}>{dudi.nama_perusahaan}</h4>
                    <p style={styles.companyAddress}>{dudi.alamat}</p>
                    <p style={styles.infoText}>
                      Penanggung Jawab: <b>{dudi.penanggung_jawab}</b>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Status & Tanggal */}
          <div style={styles.statusSection} className="statusSection">
            <div style={styles.statusLeft}>
              <Clock size={20} color="#f59e0b" />
              <span style={styles.statusDate}>{formatDate(logbook.tanggal)}</span>
            </div>
            <div style={styles.statusBadge}>Belum Diverifikasi</div>
          </div>

          {/* Kegiatan */}
          <div style={styles.section}>
            <div style={styles.sectionHeaderIcon}>
              <FileText size={24} color="#3b82f6" />
              <h3 style={styles.sectionTitle} className="sectionTitle">Kegiatan Hari Ini</h3>
            </div>
            <div style={styles.kegiatanBox} className="kegiatanBox">
              <p style={styles.kegiatanText}>{logbook.kegiatan}</p>
            </div>
          </div>

          {/* Dokumentasi */}
          <div style={styles.section}>
            <div style={styles.sectionHeaderIcon}>
              <FileCheck size={24} color="#10b981" />
              <h3 style={styles.sectionTitle} className="sectionTitle">Dokumentasi</h3>
            </div>
            <div style={styles.dokumentasiBox} className="dokumentasiBox">
              <div style={styles.fileInfo}>
                <FileText size={20} color="#10b981" />
                <span style={styles.fileName}>{logbook.file}</span>
              </div>
              <button style={styles.downloadBtn} className="downloadBtn" onClick={handleDownload}>
                <Download size={16} color="#fff" />
                <span>Unduh</span>
              </button>
            </div>
          </div>

          <div style={styles.divider}></div>

          {/* Footer */}
          <div style={styles.footer} className="footer">
            <p style={{margin: 0, color: "#64748b"}}>Dibuat: {formatDateTime(logbook.created_at)}</p>
            <p style={{margin: 0, color: "#64748b"}}>Diperbarui: {formatDateTime(logbook.updated_at)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: "100vh",
    width: "100%",
    background: "linear-gradient(135deg, #1e3a8a, #3b82f6, #60a5fa)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "2rem",
    boxSizing: "border-box",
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
  section: { marginBottom: "2.5rem" },
  headerSection: { width: "100%" },
  sectionHeader: { display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1rem" },
  sectionHeaderIcon: { display: "flex", gap: "0.75rem", alignItems: "center", marginBottom: "1rem" },
  sectionTitle: { margin: 0, fontSize: "20px", fontWeight: "700", color: "#1e293b" },
  dateText: { margin: "0.25rem 0 0 0", fontSize: "14px", color: "#64748b" },

  divider: { height: "1px", background: "#e5e7eb", margin: "2rem 0" },

  infoCard: {
    background: "#f9fafb",
    borderRadius: "12px",
    padding: "2rem",
    border: "1px solid #e5e7eb",
  },
  infoRow: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "2.5rem",
  },
  infoColumn: { display: "flex", flexDirection: "column" },
  userProfile: { display: "flex", gap: "1.25rem", alignItems: "flex-start" },
  avatarWrapper: {
    width: "70px",
    height: "70px",
    minWidth: "70px",
    borderRadius: "50%",
    background: "#3b82f6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
  },
  userInfo: { display: "flex", flexDirection: "column", gap: "0.4rem" },
  userName: { margin: 0, fontSize: "19px", fontWeight: "700", color: "#1e293b" },
  infoText: { fontSize: "14px", color: "#475569", margin: 0, lineHeight: 1.6 },

  companyInfo: { display: "flex", flexDirection: "column", gap: "0.6rem" },
  companyName: { margin: 0, fontSize: "17px", fontWeight: "700", color: "#1e293b" },
  companyAddress: { fontSize: "14px", color: "#64748b", margin: 0, lineHeight: 1.6 },

  statusSection: {
    background: "#fffbeb",
    borderRadius: "12px",
    padding: "1.25rem 1.75rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "1rem",
    marginBottom: "2.5rem",
    border: "1px solid #fef3c7",
  },
  statusLeft: { display: "flex", gap: "0.75rem", alignItems: "center" },
  statusDate: { fontWeight: "600", fontSize: "15px", color: "#1e293b" },
  statusBadge: {
    background: "#f59e0b",
    color: "#fff",
    padding: "0.6rem 1.25rem",
    borderRadius: "8px",
    fontWeight: "600",
    fontSize: "14px",
  },

  kegiatanBox: {
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "1.75rem",
  },
  kegiatanText: { margin: 0, lineHeight: 1.8, color: "#374151", fontSize: "15px" },

  dokumentasiBox: {
    background: "#f0fdf4",
    border: "1px solid #10b981",
    borderRadius: "12px",
    padding: "1.75rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "1rem",
  },
  fileInfo: { display: "flex", gap: "0.75rem", alignItems: "center", flex: 1 },
  fileName: { fontWeight: "600", fontSize: "15px", color: "#1e293b", wordBreak: "break-word" },
  downloadBtn: {
    background: "#059669",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "0.75rem 1.5rem",
    display: "flex",
    gap: "0.5rem",
    alignItems: "center",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    whiteSpace: "nowrap",
  },

  footer: { 
    fontSize: "14px", 
    display: "flex", 
    justifyContent: "space-between",
    alignItems: "center",
    gap: "1rem",
    paddingTop: "1rem",
    flexWrap: "wrap",
  },

  loading: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    fontSize: "18px",
    color: "#fff",
  },
};

export default AksiMenunggu;