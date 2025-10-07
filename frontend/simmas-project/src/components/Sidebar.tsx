import React, { useState, useEffect } from 'react';

interface NavigationItem {
    id: string;
    title: string;
    icon: string;
    path: string;
}

interface SidebarProps {
    activeMenu: string;
    onNavigate?: (menuId: string) => void;
    isMobileOpen?: boolean;
    onMobileClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
    activeMenu,
    onNavigate,
    isMobileOpen = false,
    onMobileClose
}) => {
    const [navigationItems] = useState<NavigationItem[]>([
        {
            id: 'dashboard',
            title: 'Dashboard',
            icon: 'fas fa-tachometer-alt',
            path: '/admin/dashboard'
        },
        {
            id: 'dudi',
            title: 'DUDI',
            icon: 'fas fa-building',
            path: '/admin/dudi'
        },
        {
            id: 'users',
            title: 'Pengguna',
            icon: 'fas fa-users',
            path: '/admin/users'
        },
        {
            id: 'settings',
            title: 'Pengaturan',
            icon: 'fas fa-cog',
            path: '/admin/settings'
        }
    ]);

    const handleNavigation = (item: NavigationItem, event: React.MouseEvent) => {
        event.preventDefault();
        
        if (onNavigate) {
            onNavigate(item.id);
        }
        
        if (onMobileClose && window.innerWidth <= 768) {
            onMobileClose();
        }
        
        // Here you would typically use React Router
        console.log(`Navigating to ${item.path}`);
    };

    const handleKeyNavigation = (item: NavigationItem, event: React.KeyboardEvent) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            handleNavigation(item, event as any);
        }
    };

    // Handle mobile sidebar overlay click
    const handleOverlayClick = (event: React.MouseEvent) => {
        if (event.target === event.currentTarget && onMobileClose) {
            onMobileClose();
        }
    };

    useEffect(() => {
        // Handle escape key to close mobile sidebar
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && isMobileOpen && onMobileClose) {
                onMobileClose();
            }
        };

        if (isMobileOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden'; // Prevent body scroll
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isMobileOpen, onMobileClose]);

    const sidebarClasses = `sidebar ${isMobileOpen ? 'mobile-open' : ''}`;

    return (
        <>
            {/* Mobile Overlay */}
            {isMobileOpen && (
                <div 
                    className="sidebar-overlay"
                    onClick={handleOverlayClick}
                    aria-hidden="true"
                />
            )}
            
            <aside className={sidebarClasses} role="navigation" aria-label="Main Navigation">
                {/* Logo Header */}
                <div className="logo-header">
                    <div className="logo-icon">
                        <i className="fas fa-graduation-cap" aria-hidden="true"></i>
                    </div>
                    <h1>SIMMAS</h1>
                    <p>Sistem Manajemen Magang Siswa</p>
                </div>
                
                {/* Navigation Menu */}
                <nav className="navigation">
                    {navigationItems.map((item) => (
                        <div
                            key={item.id}
                            className={`nav-item ${activeMenu === item.id ? 'active' : ''}`}
                        >
                            <a
                                href={item.path}
                                className="nav-link"
                                onClick={(e) => handleNavigation(item, e)}
                                onKeyDown={(e) => handleKeyNavigation(item, e)}
                                role="menuitem"
                                tabIndex={0}
                                aria-current={activeMenu === item.id ? 'page' : undefined}
                            >
                                <i className={item.icon} aria-hidden="true"></i>
                                <span>{item.title}</span>
                            </a>
                        </div>
                    ))}
                </nav>
                
                {/* Sidebar Footer */}
                <div className="sidebar-footer">
                    <p><strong>SMK Negeri 1 Surabaya</strong></p>
                    <p>Sistem Pelaporan v1.0</p>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;