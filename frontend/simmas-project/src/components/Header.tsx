import React, { useState, useEffect } from 'react';

interface User {
    name: string;
    role: string;
    avatar?: string;
}

interface HeaderProps {
    title: string;
    subtitle: string;
    user: User;
    onMobileToggle?: () => void;
}

const Header: React.FC<HeaderProps> = ({
    title,
    subtitle,
    user,
    onMobileToggle
}) => {
    const [currentDateTime, setCurrentDateTime] = useState<string>('');
    const [isMobile, setIsMobile] = useState<boolean>(false);

    useEffect(() => {
        const updateDateTime = () => {
            const now = new Date();
            const options: Intl.DateTimeFormatOptions = {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            };
            
            const dateString = now.toLocaleDateString('id-ID', options);
            const timeString = now.toLocaleTimeString('id-ID', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });

            setCurrentDateTime(`${dateString} - ${timeString} | ${subtitle}`);
        };

        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        updateDateTime();
        handleResize();
        
        const dateTimer = setInterval(updateDateTime, 60000);
        window.addEventListener('resize', handleResize);

        return () => {
            clearInterval(dateTimer);
            window.removeEventListener('resize', handleResize);
        };
    }, [subtitle]);

    const handleUserProfileClick = () => {
        // Handle user profile menu
        console.log('User profile clicked');
    };

    return (
        <header className="main-header">
            <div className="header-content">
                {isMobile && (
                    <button 
                        className="mobile-toggle"
                        onClick={onMobileToggle}
                        aria-label="Toggle Mobile Menu"
                    >
                        <i className="fas fa-bars"></i>
                    </button>
                )}
                
                <div className="page-title">
                    <h1>{title}</h1>
                    <p className="page-subtitle">
                        {currentDateTime}
                    </p>
                </div>
                
                <div 
                    className="user-profile"
                    onClick={handleUserProfileClick}
                    role="button"
                    tabIndex={0}
                    onKeyPress={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            handleUserProfileClick();
                        }
                    }}
                >
                    <div className="user-avatar">
                        <i className={user.avatar || 'fas fa-user-shield'}></i>
                    </div>
                    <div className="user-info">
                        <h3>{user.name}</h3>
                        <span>{user.role}</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;