import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { SensorDataPoint } from '../types';

interface SensorDataViewerProps {
    vibrationData: SensorDataPoint[];
    acousticData: SensorDataPoint[];
    thermalData: SensorDataPoint[];
}

type SensorType = 'Vibration' | 'Acoustic' | 'Visual' | 'Thermal';

const MiniChart: React.FC<{data: SensorDataPoint[], color: string}> = ({ data, color }) => (
    <div style={{width: '100%', height: 100}}>
        <ResponsiveContainer>
            <AreaChart data={data} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                 <defs>
                    <linearGradient id={`color${color}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
                        <stop offset="95%" stopColor={color} stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', fontSize: '12px' }} 
                    labelStyle={{ color: '#8892b0' }}
                />
                <XAxis dataKey="x" stroke="#8892b0" fontSize={10} />
                <YAxis stroke="#8892b0" fontSize={10} />
                <Area type="monotone" dataKey="y" stroke={color} fillOpacity={1} fill={`url(#color${color})`} />
            </AreaChart>
        </ResponsiveContainer>
    </div>
);


export const SensorDataViewer: React.FC<SensorDataViewerProps> = ({ vibrationData, acousticData, thermalData }) => {
    const [activeSensor, setActiveSensor] = useState<SensorType>('Vibration');

    const renderContent = () => {
        switch(activeSensor) {
            case 'Vibration':
                return <MiniChart data={vibrationData} color="#f97316" />;
            case 'Acoustic':
                return <MiniChart data={acousticData} color="#64ffda" />;
            case 'Thermal':
                return <MiniChart data={thermalData} color="#ef4444" />;
            case 'Visual':
                return (
                    <div className="w-full h-[100px] bg-black rounded-md flex items-center justify-center">
                        <div className="border-2 border-dashed border-sentinel-red p-2 text-center">
                            <p className="text-sentinel-red font-bold">OBSTACLE DETECTED</p>
                            <p className="text-xs text-sentinel-red/80">Confidence: 98%</p>
                        </div>
                    </div>
                )
        }
    }

    return (
        <div className="holographic-panel p-4">
            <h3 className="text-lg font-semibold text-sentinel-light-slate mb-3">Live Sensor Feeds</h3>
            <div className="flex space-x-2 mb-4">
                {(['Vibration', 'Acoustic', 'Thermal', 'Visual'] as SensorType[]).map(sensor => (
                    <button 
                        key={sensor}
                        onClick={() => setActiveSensor(sensor)}
                        className={`text-xs font-semibold py-1 px-3 rounded-full transition-colors ${activeSensor === sensor ? 'bg-sentinel-green text-sentinel-blue' : 'bg-sentinel-blue/50 text-sentinel-slate hover:bg-sentinel-blue'}`}
                    >
                        {sensor}
                    </button>
                ))}
            </div>
            {renderContent()}
        </div>
    )
};
