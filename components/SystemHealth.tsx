import React from 'react';
import { GaugeIcon } from './IconComponents';

export const SystemHealth: React.FC = () => {
    const percentage = 99.99;
    const radius = 60;
    const stroke = 8;
    const normalizedRadius = radius - stroke * 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="holographic-panel p-4">
            <h3 className="text-lg font-semibold text-sentinel-light-slate mb-4 flex items-center">
                <GaugeIcon />
                System Health & Data Integrity
            </h3>
            <div className="flex items-center justify-center space-x-6">
                <div className="relative">
                    <svg
                        height={radius * 2}
                        width={radius * 2}
                        >
                        <circle
                            stroke="rgba(100, 255, 218, 0.1)"
                            fill="transparent"
                            strokeWidth={stroke}
                            r={normalizedRadius}
                            cx={radius}
                            cy={radius}
                        />
                        <circle
                            stroke="#64ffda"
                            fill="transparent"
                            strokeWidth={stroke}
                            strokeDasharray={circumference + ' ' + circumference}
                            style={{ strokeDashoffset, strokeLinecap: 'round', transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                            r={normalizedRadius}
                            cx={radius}
                            cy={radius}
                        />
                    </svg>
                    <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
                         <span className="text-2xl font-bold text-sentinel-green">{percentage}%</span>
                         <span className="text-xs text-sentinel-slate">Uptime</span>
                    </div>
                </div>
                <div className="text-sm space-y-2">
                    <p>Status: <span className="font-semibold text-sentinel-green">All Systems Operational</span></p>
                    <p>Data Integrity: <span className="font-semibold text-sentinel-green">Verified</span></p>
                    <p>Network: <span className="font-semibold text-sentinel-green">Stable</span></p>
                </div>
            </div>
        </div>
    )
}
