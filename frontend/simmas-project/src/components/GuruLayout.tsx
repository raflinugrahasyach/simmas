import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { LayoutDashboard, Briefcase, BookOpen, Users, LogOut, Menu, X } from 'lucide-react';

interface GuruLayoutProps {
  children: ReactNode;
}

// Removed unused MenuItem interface

const GuruLayout = ({ children }: GuruLayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [guruInfo, setGuruInfo] = useState({
    name: 'Guru Pembimbing',
    school: 'SMK Negeri 1 Surabaya',
    role: 'Guru Pembimbing Magang / Siswa'
  });

  useEffect(() => {
    fetchGuruInfo();
  }, []);

  const fetchGuruInfo = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/guru/profile', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      setGuruInfo({
        name: data.nama || 'Guru Pembimbing',
        school: 'SMK Negeri 1 Surabaya',
        role: 'Guru Pembimbing Magang / Siswa'
      });
    } catch (error) {
      console.error('Error fetching guru info:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, description: 'Informasi Ringkasan' },
    { id: 'data', label: 'Data', icon: Users, description: 'Daftar siswa & instansi' },
    { id: 'magang', label: 'Magang', icon: Briefcase, description: 'Kelola data magang' },
    { id: 'jurnal-harian', label: 'Jurnal Harian', icon: BookOpen, description: 'Kelola Jurnal Harian' }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className={`bg-white shadow-lg transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col`}>
        {/* Logo Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-2">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            {isSidebarOpen && (
              <div>
                <h1 className="font-bold text-gray-900">SIMMAS</h1>
                <p className="text-xs text-gray-500">Guru Portal</p>
              </div>
            )}
          </div>
        </div>

        {/* School Info */}
        {isSidebarOpen && (
          <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 border-b border-blue-200">
            <h3 className="font-semibold text-sm text-gray-900">{guruInfo.school}</h3>
            <p className="text-xs text-gray-600 mt-1">{guruInfo.role}</p>
          </div>
        )}

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeMenu === item.id
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <item.icon className={`w-5 h-5 ${!isSidebarOpen && 'mx-auto'}`} />
              {isSidebarOpen && (
                <div className="flex-1 text-left">
                  <p className="font-medium text-sm">{item.label}</p>
                  <p className={`text-xs ${activeMenu === item.id ? 'text-blue-100' : 'text-gray-500'}`}>
                    {item.description}
                  </p>
                </div>
              )}
            </button>
          ))}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-gray-200">
          {isSidebarOpen && (
            <div className="mb-3 p-3 bg-gray-50 rounded-lg">
              <p className="font-semibold text-sm text-gray-900">{guruInfo.name}</p>
              <p className="text-xs text-gray-600 mt-1">Guru Pembimbing</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-all"
          >
            <LogOut className={`w-5 h-5 ${!isSidebarOpen && 'mx-auto'}`} />
            {isSidebarOpen && <span className="font-medium text-sm">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-semibold text-gray-900">{guruInfo.name}</p>
                <p className="text-xs text-gray-500">Guru Pembimbing</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                {guruInfo.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default GuruLayout;