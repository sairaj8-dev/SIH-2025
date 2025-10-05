import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { DashboardMetric, AlertLevel, SensorDataPoint } from '../types';
import { DownloadIcon, ChevronDownIcon } from './IconComponents';
import { DEGRADATION_DETAIL_DATA, ACOUSTIC_DETAIL_DATA } from '../constants';

interface ResultsTableProps {
  results: DashboardMetric[];
}

const getAlertClasses = (level: AlertLevel): string => {
  switch (level) {
    case AlertLevel.CRITICAL:
      return 'bg-red-900/50 border-l-4 border-sentinel-red';
    case AlertLevel.WARNING:
      return 'bg-orange-900/50 border-l-4 border-sentinel-orange';
    case AlertLevel.INFO:
      return 'border-l-4 border-sky-500';
    default:
      return 'border-l-4 border-transparent';
  }
};

const DetailChart: React.FC<{data: SensorDataPoint[], color: string, name: string}> = ({ data, color, name }) => (
    <div style={{width: '100%', height: 120}}>
        <ResponsiveContainer>
            <AreaChart data={data} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                 <defs>
                    <linearGradient id={`colorDetail${color}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
                        <stop offset="95%" stopColor={color} stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <Tooltip 
                    contentStyle={{ backgroundColor: '#0a192f', border: '1px solid #334155', fontSize: '12px' }} 
                    labelStyle={{ color: '#8892b0' }}
                />
                <XAxis dataKey="x" stroke="#8892b0" fontSize={10} />
                <YAxis stroke="#8892b0" fontSize={10} />
                <Area type="monotone" dataKey="y" name={name} stroke={color} fillOpacity={1} fill={`url(#colorDetail${color})`} />
            </AreaChart>
        </ResponsiveContainer>
    </div>
);


const ExpandedContent: React.FC<{item: DashboardMetric}> = ({ item }) => {
    const renderDetails = () => {
        if (!item.details) return null;
        
        const getTypeClasses = (type: string) => {
            switch (type) {
                case 'critical': return 'text-sentinel-red font-bold';
                case 'warning': return 'text-sentinel-orange';
                default: return 'text-sentinel-light-slate';
            }
        };

        return (
            <div className={`text-xs font-mono space-y-1 ${item.metric !== 'Critical Alert' ? 'mt-4' : ''}`}>
                 {item.metric !== 'Critical Alert' && <h4 className="text-sm font-semibold text-sentinel-light-slate mb-2 font-sans">Event Log:</h4>}
                 {item.details.map((detail, index) => (
                    <p key={index}>
                        <span className="text-sentinel-slate">[{detail.timestamp}]</span>{' '}
                        <span className="text-sentinel-green">{detail.source}:</span>{' '}
                        <span className={getTypeClasses(detail.type)}>{detail.log}</span>
                    </p>
                 ))}
            </div>
        );
    };

    switch(item.metric) {
        case 'Critical Alert':
            return renderDetails()
        case 'Track Degradation Forecast':
            return (
                <div>
                    <h4 className="text-sm font-semibold text-sentinel-light-slate mb-2">VAV Trend (Last 4 Weeks)</h4>
                    <DetailChart data={DEGRADATION_DETAIL_DATA} color="#f97316" name="VAV" />
                    {renderDetails()}
                </div>
            )
        case 'Component Health':
            return (
                <div>
                    <h4 className="text-sm font-semibold text-sentinel-light-slate mb-2">Acoustic Anomaly Signature (Last 12 Hours)</h4>
                    <DetailChart data={ACOUSTIC_DETAIL_DATA} color="#eab308" name="Acoustic Signature" />
                    {renderDetails()}
                </div>
            )
        default:
            return null;
    }
}


export const ResultsTable: React.FC<ResultsTableProps> = ({ results }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [acknowledgedIndices, setAcknowledgedIndices] = useState<Set<number>>(new Set());

  const handleToggle = (index: number) => {
    // Financial Impact card is not expandable
    if (results[index].alertLevel === AlertLevel.INFO) return;
    
    // Acknowledge the alert on first expansion
    if (!acknowledgedIndices.has(index)) {
      setAcknowledgedIndices(prev => new Set(prev).add(index));
    }
    
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const handleExport = () => {
    // ... (export logic remains the same)
  };

  return (
    <div className="holographic-panel overflow-hidden">
      <div className="flex justify-between items-center p-4 border-b border-sentinel-green/20">
        <h3 className="text-lg font-semibold text-sentinel-light-slate">Dashboard Metrics</h3>
         <button onClick={handleExport} className="flex items-center bg-sentinel-green/10 text-sentinel-green font-semibold py-2 px-4 rounded-lg hover:bg-sentinel-green/20 transition-colors">
          <DownloadIcon />
          Export
        </button>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-full">
            {results.map((item, index) => {
                const isExpandable = item.alertLevel !== AlertLevel.INFO;
                const isExpanded = expandedIndex === index;
                const isUnacknowledged = (item.alertLevel === AlertLevel.CRITICAL || item.alertLevel === AlertLevel.WARNING) && !acknowledgedIndices.has(index);

                let animationClass = '';
                if (isUnacknowledged) {
                    if (item.alertLevel === AlertLevel.CRITICAL) {
                        animationClass = 'animate-pulse-glow-red';
                    } else if (item.alertLevel === AlertLevel.WARNING) {
                        animationClass = 'animate-pulse-glow-orange';
                    }
                }

                return (
                    <div key={index} className={`border-t border-slate-700/50 rounded-sm ${getAlertClasses(item.alertLevel)} ${animationClass}`}>
                        <div 
                            className={`p-4 ${isExpandable ? 'cursor-pointer' : ''}`}
                            onClick={() => handleToggle(index)}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <span className="font-bold text-sentinel-light-slate">{item.metric}</span>
                                <div className="flex items-center">
                                    <span className="text-xs font-mono text-sentinel-slate mr-4">{item.location}</span>
                                    {isExpandable && <ChevronDownIcon className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`} />}
                                </div>
                            </div>
                            <p className="text-sm text-sentinel-slate mb-2">{item.status}</p>
                            <p className="text-xs italic text-sentinel-slate/70">
                                <strong>Significance:</strong> {item.significance}
                            </p>
                        </div>
                         {isExpanded && isExpandable && (
                            <div className="px-4 pb-4 pt-2 border-t border-slate-700/50 bg-black/20">
                                <ExpandedContent item={item} />
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
      </div>
    </div>
  );
};
