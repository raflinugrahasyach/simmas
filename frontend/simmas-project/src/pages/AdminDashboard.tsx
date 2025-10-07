import React, { useState, useEffect } from "react";
import "../styles/AdminDashboard.css";
import {
  FaUserGraduate,
  FaBuilding,
  FaUsers,
  FaCog,
  FaSchool,
  FaBook,
  FaChalkboardTeacher,
} from "react-icons/fa";

interface DashboardStats {
  students: number;
  dudi: number;
  interns: number;
  logbooks: number;
}

interface Internship {
  id: number;
  studentName: string;
  dudiName: string;
  startDate: string;
  endDate: string;
  status: string;
}

interface Dudi {
  id: number;
  name: string;
  address: string;
  phone: string;
  studentCount: number;
}

interface Logbook {
  id: number;
  kegiatan: string;
  tanggal: string;
  kendala: string;
  status: string;
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    students: 0,
    dudi: 0,
    interns: 0,
    logbooks: 0,
  });

  const [internships, setInternships] = useState<Internship[]>([]);
  const [dudiList, setDudiList] = useState<Dudi[]>([]);
  const [logbooks, setLogbooks] = useState<Logbook[]>([]);
  const [activeMenu, setActiveMenu] = useState("dashboard");

useEffect(() => {
  const fetchData = async () => {
    try {
      const statsRes = await fetch("http://localhost:5000/api/stats");
      if (statsRes.ok) setStats(await statsRes.json());

      const magangRes = await fetch("http://localhost:5000/api/magang/latest?limit=2");
      if (magangRes.ok) setInternships(await magangRes.json());

      const dudiRes = await fetch("http://localhost:5000/api/dudi/latest?limit=3");
      if (dudiRes.ok) setDudiList(await dudiRes.json());

      const logbookRes = await fetch("http://localhost:5000/api/logbook/latest?limit=3");
      if (logbookRes.ok) setLogbooks(await logbookRes.json());
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  fetchData();
}, []);


  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <FaSchool className="logo" />
          <div>
            <h2>SIMMAS</h2>
            <p>Panel Admin</p>
          </div>
        </div>

        <nav className="menu">
          {[
            { key: "dashboard", icon: <FaChalkboardTeacher />, title: "Dashboard", desc: "Ringkasan sistem" },
            { key: "dudi", icon: <FaBuilding />, title: "DUDI", desc: "Manajemen DUDI" },
            { key: "users", icon: <FaUsers />, title: "Pengguna", desc: "Manajemen user" },
            { key: "settings", icon: <FaCog />, title: "Pengaturan", desc: "Konfigurasi sistem" },
          ].map((item) => (
            <div
              key={item.key}
              className={`menu-item ${activeMenu === item.key ? "active" : ""}`}
              onClick={() => setActiveMenu(item.key)}
            >
              {item.icon}
              <div>
                <b>{item.title}</b>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <FaSchool />
          <div>
            <b>SMK Negeri 1 Jenangan</b>
            <p>Sistem Pelaporan v1.0</p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="main">
        <header className="topbar">
          <div>
            <h2>SMK Negeri 1 Jenangan</h2>
            <p>Sistem Manajemen Magang Siswa</p>
          </div>
          <div className="user-info">
            <FaUsers className="icon" />
            <div>
              <b>Admin Sistem</b>
              <p>Admin</p>
            </div>
          </div>
        </header>

        <section className="content">
          <h2>Dashboard</h2>
          <p>Selamat datang di sistem pelaporan magang siswa SMK Negeri 1 Jenangan</p>

          {/* Stats cards */}
          <div className="cards">
            <div className="card">
              <h4>Total Siswa</h4>
              <FaUsers className="icon-right" />
              <p className="value">{stats.students}</p>
              <small>Seluruh siswa terdaftar</small>
            </div>
            <div className="card">
              <h4>DUDI Partner</h4>
              <FaBuilding className="icon-right" />
              <p className="value">{stats.dudi}</p>
              <small>Perusahaan mitra</small>
            </div>
            <div className="card">
              <h4>Siswa Magang</h4>
              <FaSchool className="icon-right" />
              <p className="value">{stats.interns}</p>
              <small>Sedang aktif magang</small>
            </div>
            <div className="card">
              <h4>Logbook Hari Ini</h4>
              <FaBook className="icon-right" />
              <p className="value">{stats.logbooks}</p>
              <small>Laporan masuk hari ini</small>
            </div>
          </div>

          {/* Magang Terbaru + DUDI Aktif */}
          <div className="panels">
            <div className="panel">
              <h3>
                <FaSchool /> Magang Terbaru
              </h3>
              {internships.map((m) => (
                <div key={m.id} className="panel-item status-box">
                  <div className="item-top">
                    <b>{m.studentName}</b>
                    <span className={`status ${m.status.toLowerCase()}`}>{m.status}</span>
                  </div>
                  <p>{m.dudiName}</p>
                  <small>{m.startDate} - {m.endDate}</small>
                </div>
              ))}
            </div>

            <div className="panel">
              <h3>
                <FaBuilding /> DUDI Aktif
              </h3>
              {dudiList.map((d) => (
                <div key={d.id} className="panel-item">
                  <b>{d.name}</b>
                  <p>{d.address}</p>
                  <p>{d.phone}</p>
                  <span className="badge">{d.studentCount} siswa</span>
                </div>
              ))}
            </div>
          </div>

          {/* Logbook Terbaru */}
          <div className="panel">
            <h3>
              <FaBook /> Logbook Terbaru
            </h3>
            {logbooks.map((l) => (
              <div key={l.id} className="panel-item status-box">
                <b>{l.kegiatan}</b>
                <small>{l.tanggal}</small>
                <p className="issue">{l.kendala}</p>
                <span className={`status ${l.status.toLowerCase()}`}>{l.status}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
