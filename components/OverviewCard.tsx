import React, { useRef, useState } from 'react';
import { AlertLevel } from '../types';

interface OverviewCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  alertLevel?: AlertLevel;
}

export const OverviewCard: React.FC<OverviewCardProps> = ({ title, value, icon, alertLevel }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});

  const alertClasses = {
    [AlertLevel.CRITICAL]: 'text-sentinel-red shadow-glow-red',
    [AlertLevel.WARNING]: 'text-sentinel-orange shadow-glow-orange',
    [AlertLevel.INFO]: 'text-sentinel-slate',
    [AlertLevel.HEALTHY]: 'text-sentinel-slate',
  };
  
  const iconColorClass = alertLevel ? alertClasses[alertLevel] : 'text-sentinel-green';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    
    // Calculate rotation based on mouse position relative to the card's center
    const rotateX = -1 * ((y / height) * 2 - 1) * 10; // Max 10 degrees rotation
    const rotateY = ((x / width) * 2 - 1) * 10;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
      transition: 'transform 0.1s ease-out',
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.4s ease-out',
    });
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className="bg-sentinel-light-blue/60 backdrop-blur-sm border border-sentinel-green/20 p-5 rounded-lg shadow-lg flex items-center space-x-4 hover:shadow-glow-green"
    >
      <div className={`p-3 rounded-full bg-sentinel-blue/50 ${iconColorClass}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-sentinel-slate font-medium">{title}</p>
        <p className={`text-2xl font-bold text-sentinel-light-slate ${alertLevel ? alertClasses[alertLevel] : ''}`}>{value}</p>
      </div>
    </div>
  );
};
