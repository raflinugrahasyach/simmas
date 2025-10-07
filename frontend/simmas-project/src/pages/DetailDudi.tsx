import React, { useState, useEffect } from "react";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  User,
  X,
  Briefcase,
  Users,
  MapPinned,
} from "lucide-react";

type Dudi = {
  id: number;
  nama_perusahaan: string;
  bidang_usaha: string;
  alamat: string;
  telepon: string;
  email: string;
  penanggung_jawab: string;
  kuota_magang: number;
  sisa_kuota: number;
};

const DetailDudi: React.FC = () => {
  const [dudi, setDudi] = useState<Dudi | null>(null);
  const [isDaftar, setIsDaftar] = useState(false);

  useEffect(() => {
    const dummyDudi: Dudi = {
      id: 1,
      nama_perusahaan: "CV Digital Solusi",
      bidang_usaha: "Digital Marketing",
      alamat: "Jl. Sudirman No. 45, Surabaya",
      telepon: "031-87654321",
      email: "contact@digitalsolusi.com",
      penanggung_jawab: "Sari Dewi",
      kuota_magang: 8,
      sisa_kuota: 3,
    };

    setDudi(dummyDudi);
  }, []);

  const handleClose = () => {
    if (confirm("Tutup halaman detail DUDI?")) {
      alert("Halaman akan ditutup");
    }
  };

  const handleDaftar = () => {
    setIsDaftar(true);
    alert("Anda akan didaftarkan ke perusahaan ini");
  };

  if (!dudi) {
    return <div style={styles.loading}>Memuat data...</div>;
  }

  return (
    <div style={styles.container}>
      <style>{`
        @media (min-width: 1400px) {
          .content { padding: 3.5rem 4rem !important; }
          .header { padding: 2.5rem 4rem !important; }
          .contactGrid { grid-template-columns: repeat(2, 1fr) !important; gap: 2rem !important; }
        }
        
        @media (min-width: 1200px) and (max-width: 1399px) {
          .content { padding: 3rem !important; }
          .contactGrid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        
        @media (min-width: 769px) and (max-width: 1199px) {
          .contactGrid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        
        @media (max-width: 768px) {
          .mainCard { margin: 1rem !important; }
          .header { padding: 1.5rem !important; }
          .content { padding: 1.5rem !important; }
          .headerContent { flex-direction: column; align-items: flex-start !important; gap: 1rem !important; }
          .closeBtn { position: relative !important; top: 0 !important; right: 0 !important; }
          .contactGrid { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
        }
        
        @media (max-width: 480px) {
          .mainCard { margin: 0.5rem !important; border-radius: 12px !important; }
          .title { font-size: 22px !important; }
          .subtitle { font-size: 13px !important; }
          .sectionTitle { font-size: 17px !important; }
        }
        
        .daftarBtn { transition: all 0.3s ease; }
        .daftarBtn:hover { background: #1d4ed8 !important; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3); }
        .daftarBtn:active { transform: translateY(0); }
        
        .daftarBtnDisabled { transition: all 0.3s ease; cursor: not-allowed !important; }
        .daftarBtnDisabled:hover { transform: none !important; box-shadow: none !important; }
        
        .closeBtn { transition: all 0.3s ease; }
        .closeBtn:hover { background: rgba(255,255,255,0.3) !important; transform: scale(1.05); }
        .closeBtn:active { transform: scale(0.95); }
        
        .statusBadge { 
          animation: slideDown 0.4s ease-out;
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .contactCard { transition: all 0.3s ease; }
        .contactCard:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.08); transform: translateY(-2px); }
        
        * { box-sizing: border-box; }
      `}</style>
      <div style={styles.mainCard} className="mainCard">
        {/* Header */}
        <div style={styles.header} className="header">
          <div style={styles.headerContent} className="headerContent">
            <div style={styles.companyHeader}>
              <div style={styles.logoWrapper}>
                <Building2 size={32} color="#fff" />
              </div>
              <div>
                <h2 style={styles.title} className="title">{dudi.nama_perusahaan}</h2>
                <p style={styles.subtitle} className="subtitle">{dudi.bidang_usaha}</p>
              </div>
            </div>
            <button style={styles.closeBtn} className="closeBtn" onClick={handleClose}>
              <X size={24} color="#fff" />
            </button>
          </div>
          
          {isDaftar && (
            <div style={styles.statusBadge} className="statusBadge">
              <span style={styles.statusText}>⏳ Menunggu Verifikasi</span>
            </div>
          )}
        </div>

        <div style={styles.content} className="content">
          {/* Informasi Kontak */}
          <div style={styles.section}>
            <div style={styles.sectionHeaderIcon}>
              <Phone size={24} color="#3b82f6" />
              <h3 style={styles.sectionTitle} className="sectionTitle">Informasi Kontak</h3>
            </div>

            <div style={styles.contactGrid} className="contactGrid">
              {/* Alamat */}
              <div style={styles.contactCard} className="contactCard">
                <div style={styles.contactIcon}>
                  <MapPin size={20} color="#3b82f6" />
                </div>
                <div style={styles.contactInfo}>
                  <p style={styles.contactLabel}>Alamat</p>
                  <p style={styles.contactValue}>{dudi.alamat}</p>
                </div>
              </div>

              {/* Telepon */}
              <div style={styles.contactCard} className="contactCard">
                <div style={styles.contactIcon}>
                  <Phone size={20} color="#3b82f6" />
                </div>
                <div style={styles.contactInfo}>
                  <p style={styles.contactLabel}>Telepon</p>
                  <p style={styles.contactValue}>{dudi.telepon}</p>
                </div>
              </div>

              {/* Email */}
              <div style={styles.contactCard} className="contactCard">
                <div style={styles.contactIcon}>
                  <Mail size={20} color="#3b82f6" />
                </div>
                <div style={styles.contactInfo}>
                  <p style={styles.contactLabel}>Email</p>
                  <p style={styles.contactValue}>{dudi.email}</p>
                </div>
              </div>

              {/* Penanggung Jawab */}
              <div style={styles.contactCard} className="contactCard">
                <div style={styles.contactIcon}>
                  <User size={20} color="#3b82f6" />
                </div>
                <div style={styles.contactInfo}>
                  <p style={styles.contactLabel}>Penanggung Jawab</p>
                  <p style={styles.contactValue}>{dudi.penanggung_jawab}</p>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.divider}></div>

          {/* Informasi Magang */}
          <div style={styles.section}>
            <div style={styles.sectionHeaderIcon}>
              <Briefcase size={24} color="#10b981" />
              <h3 style={styles.sectionTitle} className="sectionTitle">Informasi Magang</h3>
            </div>

            <div style={styles.magangInfo}>
              <div style={styles.magangCard}>
                <div style={styles.magangItem}>
                  <Users size={20} color="#10b981" />
                  <div>
                    <p style={styles.magangLabel}>Bidang Usaha</p>
                    <p style={styles.magangValue}>{dudi.bidang_usaha}</p>
                  </div>
                </div>
              </div>

              <div style={styles.magangCard}>
                <div style={styles.magangItem}>
                  <Users size={20} color="#10b981" />
                  <div>
                    <p style={styles.magangLabel}>Kuota Magang</p>
                    <p style={styles.magangValue}>{dudi.kuota_magang}</p>
                  </div>
                </div>
              </div>

              <div style={styles.magangCard}>
                <div style={styles.magangItem}>
                  <MapPinned size={20} color="#10b981" />
                  <div>
                    <p style={styles.magangLabel}>Sisa Tersedia</p>
                    <p style={styles.magangValue}>{dudi.sisa_kuota} slot</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.divider}></div>

          {/* Button Daftar */}
          <div style={styles.actionSection}>
            <button 
              style={isDaftar ? styles.daftarBtnDisabled : styles.daftarBtn} 
              className={isDaftar ? "daftarBtnDisabled" : "daftarBtn"}
              onClick={handleDaftar}
              disabled={isDaftar}
            >
              <Briefcase size={18} />
              <span>{isDaftar ? "Sudah Mendaftar" : "Daftar Magang"}</span>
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
    background: "linear-gradient(135deg, #1e3a8a, #3b82f6, #60a5fa)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "2rem",
    boxSizing: "border-box",
    overflowX: "hidden",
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
  companyHeader: {
    display: "flex",
    alignItems: "center",
    gap: "1.5rem",
    flex: 1,
  },
  logoWrapper: {
    width: "70px",
    height: "70px",
    minWidth: "70px",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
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
  
  statusBadge: {
    background: "#fbbf24",
    padding: "0.5rem 1rem",
    borderRadius: "8px",
    marginTop: "1rem",
    display: "inline-block",
  },
  statusText: {
    color: "#78350f",
    fontSize: "13px",
    fontWeight: "600",
  },

  content: { padding: "2.5rem" },
  section: { marginBottom: "2.5rem" },
  sectionHeaderIcon: { display: "flex", gap: "0.75rem", alignItems: "center", marginBottom: "1.5rem" },
  sectionTitle: { margin: 0, fontSize: "20px", fontWeight: "700", color: "#1e293b" },

  divider: { height: "1px", background: "#e5e7eb", margin: "2rem 0" },

  contactGrid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "1.5rem",
  },
  contactCard: {
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "1.25rem",
    display: "flex",
    gap: "1rem",
    alignItems: "flex-start",
  },
  contactIcon: {
    width: "40px",
    height: "40px",
    minWidth: "40px",
    borderRadius: "8px",
    background: "#eff6ff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    margin: 0,
    fontSize: "13px",
    color: "#64748b",
    fontWeight: "500",
  },
  contactValue: {
    margin: "0.25rem 0 0 0",
    fontSize: "15px",
    color: "#1e293b",
    fontWeight: "600",
    lineHeight: 1.5,
  },

  magangInfo: {
    background: "#f0fdf4",
    border: "1px solid #10b981",
    borderRadius: "12px",
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  magangCard: {
    background: "#fff",
    borderRadius: "8px",
    padding: "1rem",
  },
  magangItem: {
    display: "flex",
    gap: "1rem",
    alignItems: "center",
  },
  magangLabel: {
    margin: 0,
    fontSize: "13px",
    color: "#64748b",
    fontWeight: "500",
  },
  magangValue: {
    margin: "0.25rem 0 0 0",
    fontSize: "16px",
    color: "#1e293b",
    fontWeight: "700",
  },

  actionSection: {
    display: "flex",
    justifyContent: "flex-end",
    paddingTop: "1rem",
  },
  daftarBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "0.875rem 2.5rem",
    display: "flex",
    gap: "0.5rem",
    alignItems: "center",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "15px",
  },
  
  daftarBtnDisabled: {
    background: "#9ca3af",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "0.875rem 2.5rem",
    display: "flex",
    gap: "0.5rem",
    alignItems: "center",
    cursor: "not-allowed",
    fontWeight: "600",
    fontSize: "15px",
    opacity: 0.7,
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

export default DetailDudi;