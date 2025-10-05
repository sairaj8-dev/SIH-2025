import React from 'react';
import { HISTORICAL_LOSSES, PROJECTED_IMPACT } from '../constants';
import { DownloadIcon } from './IconComponents';

const Table: React.FC<{headers: string[], data: any[], accessors: string[]}> = ({ headers, data, accessors }) => (
    <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
            <thead>
                <tr className="border-b border-sentinel-green/20">
                    {headers.map(h => <th key={h} className="p-2 font-semibold text-sentinel-slate">{h}</th>)}
                </tr>
            </thead>
            <tbody>
                {data.map((row, rowIndex) => (
                    <tr key={rowIndex} className="border-b border-slate-700/50">
                        {accessors.map(accessor => (
                            <td key={accessor} className="p-2 align-top">
                                {row[accessor]}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);


export const AvoidedImpactReport: React.FC = () => {
    return (
        <div className="holographic-panel p-4 flex flex-col gap-6 h-full">
            <div>
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold text-sentinel-light-slate">Historical Context of Losses</h3>
                    <button className="flex items-center text-xs bg-sentinel-green/10 text-sentinel-green font-semibold py-1 px-2 rounded-md hover:bg-sentinel-green/20 transition-colors">
                        <DownloadIcon />
                    </button>
                </div>
                <Table 
                    headers={['Metric', 'Historical Data', 'Avg Loss Per Accident']}
                    data={HISTORICAL_LOSSES}
                    accessors={['metric', 'historicalData', 'avgLoss']}
                />
            </div>
            <div>
                 <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold text-sentinel-light-slate">Projected Avoided Impact (Simulated)</h3>
                    <button className="flex items-center text-xs bg-sentinel-green/10 text-sentinel-green font-semibold py-1 px-2 rounded-md hover:bg-sentinel-green/20 transition-colors">
                        <DownloadIcon />
                    </button>
                </div>
                 <Table 
                    headers={['Annual Scenario', 'Metric', 'Status/Impact']}
                    data={PROJECTED_IMPACT}
                    accessors={['scenario', 'metric', 'status']}
                />
            </div>
        </div>
    );
};
