import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/MagangSiswa.css";
import {
  FaSchool,
  FaBuilding,
  FaChalkboardTeacher,
  FaBook,
  FaUserGraduate,
  FaCheckCircle,
  FaCalendar,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaUsers,
} from "react-icons/fa";

// tipe data
type MagangSiswa = {
  id: number;
  nama_siswa: string;
  nis: string;
  kelas: string;
  jurusan: string;
  nama_perusahaan: string;
  alamat_dudi: string;
  tanggal_mulai: string;
  tanggal_selesai: string;
  status: "aktif" | "selesai" | "pending";
  nilai?: number;
};

const MagangSiswa: React.FC = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("magang");
  const [data, setData] = useState<MagangSiswa | null>(null);

  useEffect(() => {
    // dummy data - dalam implementasi asli ambil dari API berdasarkan user login
    let dummyData: MagangSiswa = {
      id: 1,
      nama_siswa: "Budi Santoso",
      nis: "12345",
      kelas: "XII RPL 1",
      jurusan: "Rekayasa Perangkat Lunak",
      nama_perusahaan: "PT Maju Jaya",
      alamat_dudi: "Jl. Industri No. 5, Jakarta Selatan",
      tanggal_mulai: "2024-02-01",
      tanggal_selesai: "2025-01-02",
      status: "pending" as const,
    };

    // Dynamically set status based on current date
    const today = new Date();
    const mulaiDate = new Date(dummyData.tanggal_mulai);
    const selesaiDate = new Date(dummyData.tanggal_selesai);

    if (today < mulaiDate) {
      dummyData.status = "pending";
    } else if (today >= mulaiDate && today <= selesaiDate) {
      dummyData.status = "aktif";
    } else {
      dummyData.status = "selesai";
      dummyData.nilai = 85;
    }

    setData(dummyData);
  }, []);

  const handleMenuClick = (menu: string) => {
    setActiveMenu(menu);
    switch (menu) {
      case "dashboard":
        navigate("/siswa-dashboard");
        break;
      case "dudi":
        navigate("/siswa-dudi");
        break;
      case "magang":
        navigate("/siswa-magang");
        break;
      case "jurnal":
        navigate("/siswa-jurnal");
        break;
      default:
        break;
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const months = [
      "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
      "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
    ];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "aktif":
        return "#10b981";
      case "selesai":
        return "#3b82f6";
      case "pending":
        return "#6b7280";
      default:
        return "#6b7280";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "aktif":
        return "Aktif";
      case "selesai":
        return "Selesai";
      case "pending":
        return "Pending";
      default:
        return status;
    }
  };

  if (!data) {
    return <div className="loading">Memuat data...</div>;
  }

  return (
    <div className="layout">
      {/* sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <FaSchool className="logo" />
          <div>
            <b>SIMMAS</b>
            <p>Panel Siswa</p>
          </div>
        </div>
        <nav className="menu">
          <div
            className={`menu-item ${activeMenu === "dashboard" ? "active" : ""}`}
            onClick={() => handleMenuClick("dashboard")}
          >
            <FaChalkboardTeacher />
            <div>
              <b>Dashboard</b>
              <p>Ringkasan sistem</p>
            </div>
          </div>
          <div
            className={`menu-item ${activeMenu === "dudi" ? "active" : ""}`}
            onClick={() => handleMenuClick("dudi")}
          >
            <FaBuilding />
            <div>
              <b>DUDI</b>
              <p>Tempat Magang</p>
            </div>
          </div>
          <div
            className={`menu-item ${activeMenu === "magang" ? "active" : ""}`}
            onClick={() => handleMenuClick("magang")}
          >
            <FaGraduationCap />
            <div>
              <b>Magang</b>
              <p>Program magang</p>
            </div>
          </div>
          <div
            className={`menu-item ${activeMenu === "jurnal" ? "active" : ""}`}
            onClick={() => handleMenuClick("jurnal")}
          >
            <FaBook />
            <div>
              <b>Jurnal Harian</b>
              <p>Catatan harian</p>
            </div>
          </div>
        </nav>
        <div className="sidebar-footer">
          <FaSchool className="logo" />
          <div>
            <b>SMK Negeri 1 Jenangan</b>
            <p>Sistem Pelaporan v1.0</p>
          </div>
        </div>
      </aside>

      {/* main */}
      <main className="main">
        {/* topbar */}
        <header className="topbar">
          <div>
            <h2>SMK Negeri 1 Jenangan</h2>
            <p>Sistem Manajemen Magang Siswa</p>
          </div>
          <div className="user-info">
            <FaUserGraduate className="icon" />
            <div>
              <b>{data.nama_siswa}</b>
              <p>Siswa</p>
            </div>
          </div>
        </header>

        <section className="content">
          <h2>Status Magang Saya</h2>

          {/* Data Magang Section */}
          <div className="magang-card">
            <div className="card-header">
              <FaUsers className="header-icon" />
              <b className="card-title">Data Magang</b>
            </div>

            <div className="card-content">
              {/* Grid Container untuk alignment sempurna */}
              <div className="grid-container">
                {/* Column 1: Labels/Icons */}
                <div className="col1">
                  <div className="data-item">
                    <label className="data-label">Nama Siswa</label>
                    <p className="data-value">{data.nama_siswa}</p>
                  </div>
                </div>
                
                {/* Column 2: NIS */}
                <div className="col2">
                  <div className="data-item">
                    <label className="data-label">NIS</label>
                    <p className="data-value">{data.nis}</p>
                  </div>
                </div>

                {/* Column 1: Kelas */}
                <div className="col1">
                  <div className="data-item">
                    <label className="data-label">Kelas</label>
                    <p className="data-value">{data.kelas}</p>
                  </div>
                </div>
                
                {/* Column 2: Jurusan */}
                <div className="col2">
                  <div className="data-item">
                    <label className="data-label">Jurusan</label>
                    <p className="data-value">{data.jurusan}</p>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="divider"></div>

              {/* Icon + Nama Perusahaan & Alamat */}
              <div className="grid-container">
                <div className="col1">
                  <div className="icon-row">
                    <FaBuilding className="row-icon" />
                    <div className="data-item">
                      <label className="data-label">Nama Perusahaan</label>
                      <p className="data-value">{data.nama_perusahaan}</p>
                    </div>
                  </div>
                </div>
                
                <div className="col2">
                  <div className="data-item">
                    <label className="data-label">Alamat Perusahaan</label>
                    <p className="data-value">{data.alamat_dudi}</p>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="divider"></div>

              {/* Icon + Periode & Status */}
              <div className="grid-container">
                <div className="col1">
                  <div className="icon-row">
                    <FaCalendar className="row-icon" />
                    <div className="data-item">
                      <label className="data-label">Periode Magang</label>
                      <p className="data-value">
                        {formatDate(data.tanggal_mulai)} s.d {formatDate(data.tanggal_selesai)}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="col2">
                  <div className="data-item">
                    <label className="data-label">Status</label>
                    <span
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(data.status) }}
                    >
                      {getStatusText(data.status)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="divider"></div>

              {/* Row 5: Nilai Akhir */}
              <div className="data-row-with-icon">
                <FaCheckCircle className="row-icon" />
                <div className="data-item">
                  <label className="data-label">Nilai Akhir</label>
                  <p className="data-value">
                    {data.status === "selesai" && data.nilai ? (
                      <span className="nilai-box">{data.nilai}</span>
                    ) : (
                      <span className="nilai-pending">
                        {data.status === "selesai" ? "Belum dinilai" : "Menunggu selesai magang"}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default MagangSiswa;