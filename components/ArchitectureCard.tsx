import React from 'react';
import { ArchitectureLayer } from '../types';

interface ArchitectureCardProps {
  title: string;
  layers: ArchitectureLayer[];
}

export const ArchitectureCard: React.FC<ArchitectureCardProps> = ({ title, layers }) => {
  return (
    <div className="holographic-panel p-6 h-full">
      <h2 className="text-xl font-bold text-sentinel-light-slate mb-4">{title}</h2>
      <div className="space-y-4">
        {layers.map((layer, index) => (
          <div key={index} className="border-l-2 border-sentinel-green/50 pl-4">
            <h3 className="font-semibold text-sentinel-light-slate">{layer.title}</h3>
            <ul className="list-disc list-inside mt-1 space-y-1 text-sm">
                {layer.components.map((component, compIndex) => (
                    <li key={compIndex}>
                        <span className="font-medium text-sentinel-slate">{component.name}:</span>
                        <span className="text-sentinel-slate/80 ml-1">{component.description}</span>
                    </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
