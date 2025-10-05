import React, { useState } from 'react';
import { DashboardMetric, AlertLevel } from '../types';

interface ThreeDVisualizationProps {
    alerts: DashboardMetric[];
}

const ALERT_POSITIONS: { [key: string]: string } = {
    'ND-612': '60%',
    'ND-834': '25%',
    'ND-741': '45%',
    'ND-219': '85%',
};

const getAlertMarkerClasses = (level: AlertLevel): { wrapper: string; inner: string } => {
    switch (level) {
        case AlertLevel.CRITICAL:
            return {
                wrapper: 'w-8 h-8 bg-sentinel-red/30 rounded-full animate-throb',
                inner: 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-sentinel-red rounded-full border border-sentinel-light-slate/50'
            };
        case AlertLevel.WARNING:
            return {
                wrapper: 'w-8 h-8 bg-sentinel-orange/30 rounded-full animate-throb-orange',
                inner: 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-sentinel-orange rounded-full border border-sentinel-light-slate/50'
            };
        default:
            return { wrapper: '', inner: '' };
    }
};


export const ThreeDVisualization: React.FC<ThreeDVisualizationProps> = ({ alerts }) => {
    const [selectedAlert, setSelectedAlert] = useState<DashboardMetric | null>(null);

    return (
        <div className="holographic-panel p-4 flex flex-col justify-center items-center min-h-[300px] overflow-hidden relative">
            <div className="w-full h-full flex justify-center items-center" style={{ perspective: '800px' }}>
                 <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(60deg) rotateZ(0deg)' }}>
                    {/* Rails */}
                    <div className="absolute w-full h-1 bg-sentinel-slate/50 rounded overflow-hidden scanline" style={{ top: '45%', transform: 'translateZ(-10px)' }}></div>
                    <div className="absolute w-full h-1 bg-sentinel-slate/50 rounded overflow-hidden scanline" style={{ top: '55%', transform: 'translateZ(10px)'}}></div>
                    
                    {/* Moving Sleepers Container */}
                    <div className="absolute top-0 left-0 w-[200%] h-full animate-track-scroll">
                        {Array.from({ length: 30 }).map((_, i) => (
                            <div key={i} className="absolute w-2 h-16 bg-sentinel-slate/30" style={{
                                left: `${(100/15) * (i * 0.5)}%`,
                                top: 'calc(50% - 2rem)',
                            }}></div>
                        ))}
                    </div>

                    {/* Alert Markers */}
                    {alerts.map((alert) => {
                        if (!alert.nodeId || !ALERT_POSITIONS[alert.nodeId]) return null;
                        const classes = getAlertMarkerClasses(alert.alertLevel);
                        return (
                            <button
                                key={alert.nodeId}
                                className="absolute"
                                style={{ left: ALERT_POSITIONS[alert.nodeId], top: '50%', transform: 'translate(-50%, -50%)' }}
                                onClick={() => setSelectedAlert(alert)}
                                aria-label={`Select alert at ${alert.location}`}
                            >
                                <div className={classes.wrapper}></div>
                                <div className={classes.inner}></div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Selected Alert Info Panel */}
            {selectedAlert && (
                 <div className="absolute bottom-4 left-4 bg-sentinel-blue/80 p-3 rounded-lg shadow-2xl z-10 max-w-sm animate-fadeIn">
                    <button
                        onClick={() => setSelectedAlert(null)}
                        className="absolute top-1 right-2 text-2xl font-bold text-sentinel-slate hover:text-sentinel-light-slate leading-none"
                        aria-label="Close alert details"
                    >&times;</button>
                    <h3 className={`text-lg font-bold ${selectedAlert.alertLevel === AlertLevel.CRITICAL ? 'text-sentinel-red' : 'text-sentinel-orange'}`}>{selectedAlert.metric.toUpperCase()}</h3>
                    <p className="text-sm font-semibold text-sentinel-light-slate">{selectedAlert.location}</p>
                    <p className="text-xs text-sentinel-slate font-mono mt-1">Node ID: {selectedAlert.nodeId}</p>
                 </div>
            )}
        </div>
    );
};