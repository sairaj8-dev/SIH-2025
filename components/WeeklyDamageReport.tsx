import React from 'react';
import { WEEKLY_DAMAGE_REPORT } from '../constants';
import { DownloadIcon } from './IconComponents';
import { AlertLevel } from '../types';

const getAlertRowClass = (level: AlertLevel) => {
    switch (level) {
        case AlertLevel.CRITICAL: return 'bg-red-900/40';
        case AlertLevel.WARNING: return 'bg-orange-900/40';
        default: return '';
    }
}

export const WeeklyDamageReport: React.FC = () => {
    return (
        <div className="holographic-panel p-4 h-full">
            <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-sentinel-light-slate">Weekly Track Damage Report</h3>
                <button className="flex items-center text-xs bg-sentinel-green/10 text-sentinel-green font-semibold py-1 px-2 rounded-md hover:bg-sentinel-green/20 transition-colors">
                    <DownloadIcon />
                </button>
            </div>
             <p className="text-xs text-sentinel-slate mb-4">Pune Division (Week of 2025-10-20)</p>

            <div className="overflow-x-auto mb-6">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b border-sentinel-green/20">
                            <th className="p-2 font-semibold text-sentinel-slate">Location (Node ID)</th>
                            <th className="p-2 font-semibold text-sentinel-slate">Predictive Status</th>
                            <th className="p-2 font-semibold text-sentinel-slate">Recommended Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {WEEKLY_DAMAGE_REPORT.map((row, index) => (
                            <tr key={index} className={`border-b border-slate-700/50 ${getAlertRowClass(row.alertLevel)}`}>
                                <td className="p-2 align-top font-mono text-xs">{row.location}</td>
                                <td className="p-2 align-top">{row.predictiveStatus}</td>
                                <td className="p-2 align-top font-semibold">{row.recommendedAction}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div>
                <h4 className="font-semibold text-sentinel-light-slate mb-2">Key Data Points from Edge AI:</h4>
                <ul className="space-y-2 text-xs list-disc list-inside text-sentinel-slate">
                    <li>
                        <span className="font-semibold text-sentinel-slate">Vibration Data Trend:</span> Node ND-405's VAV exceeded 95th percentile threshold 4 times, indicating accelerated degradation.
                    </li>
                     <li>
                        <span className="font-semibold text-sentinel-slate">Acoustic Analysis:</span> No wheel/bearing defects detected (System is clean).
                    </li>
                    <li>
                        <span className="font-semibold text-sentinel-slate">Obstacle Detections:</span> 2 minor non-critical wildlife events auto-logged and cleared.
                    </li>
                     <li>
                        <span className="font-semibold text-sentinel-slate">Efficiency Metric:</span> Predictive alert for ND-405 provides 3 weeks lead time, eliminating high-cost emergency repair risks.
                    </li>
                </ul>
            </div>
        </div>
    );
};
