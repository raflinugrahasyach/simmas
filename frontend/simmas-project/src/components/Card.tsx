import React from 'react';

interface CardProps {
    className?: string;
    title: string;
    value: number;
    description: string;
    icon: string;
    onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
    className = '',
    title,
    value,
    description,
    icon,
    onClick
}) => {
    return (
        <div 
            className={`stat-card ${className}`}
            onClick={onClick}
            role={onClick ? "button" : undefined}
            tabIndex={onClick ? 0 : undefined}
        >
            <div className="stat-header">
                <div className="stat-info">
                    <div className="stat-title">{title}</div>
                    <div className="stat-number">{value}</div>
                    <div className="stat-description">{description}</div>
                </div>
                <div className="stat-icon">
                    <i className={icon}></i>
                </div>
            </div>
        </div>
    );
};

export default Card;