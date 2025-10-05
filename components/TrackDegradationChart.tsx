import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { VAVDataPoint, TimelineEvent, AlertLevel } from '../types';
import { ChartBarIcon } from './IconComponents';

interface TrackDegradationChartProps {
  data: VAVDataPoint[];
  timeline: TimelineEvent[];
}

const getTimelineColor = (level: AlertLevel) => {
    switch(level) {
        case AlertLevel.CRITICAL: return 'bg-sentinel-red';
        case AlertLevel.WARNING: return 'bg-sentinel-orange';
        case AlertLevel.INFO: return 'bg-sky-500';
        default: return 'bg-sentinel-slate';
    }
};

export const TrackDegradationChart: React.FC<TrackDegradationChartProps> = ({ data, timeline }) => {
  return (
    <div className="holographic-panel p-4 flex flex-col h-full">
        <h3 className="text-lg font-semibold text-sentinel-light-slate mb-1 flex items-center">
            <ChartBarIcon />
            Track Degradation Forecast
        </h3>
        <p className="text-sm text-sentinel-slate mb-4">Lonavala Junction Approach (VAV)</p>
        <div className="flex-grow" style={{ width: '100%', minHeight: 250 }}>
            <ResponsiveContainer>
                <LineChart
                data={data}
                margin={{
                    top: 5,
                    right: 20,
                    left: -10,
                    bottom: 20,
                }}
                >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 255, 218, 0.1)" />
                <XAxis dataKey="day" stroke="#8892b0" fontSize={12} label={{ value: 'Days', position: 'insideBottom', offset: -10, fill: '#8892b0' }} />
                <YAxis stroke="#8892b0" fontSize={12} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#ccd6f6' }} 
                    labelStyle={{ color: '#8892b0' }}
                />
                <Legend wrapperStyle={{fontSize: "12px"}}/>
                <Line 
                    type="monotone" 
                    dataKey="vav" 
                    name="Vertical Acceleration Variance"
                    stroke="#f97316" 
                    strokeWidth={2} 
                    dot={{ r: 4, fill: '#f97316' }} 
                    activeDot={{ r: 6 }} 
                />
                </LineChart>
            </ResponsiveContainer>
        </div>
        <div>
            <h4 className="font-semibold text-sentinel-light-slate mt-4 mb-2">Actionable Intervention Timeline</h4>
            <div className="space-y-3 text-xs">
                {timeline.map(event => (
                    <div key={event.time} className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-3 ${getTimelineColor(event.level)}`}></div>
                        <span className="font-bold text-sentinel-slate mr-2">{event.time}:</span>
                        <span className="text-sentinel-light-slate">{event.label}</span>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};
