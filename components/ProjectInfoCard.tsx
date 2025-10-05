import React from 'react';
import { ProjectFeature } from '../types';

interface ProjectInfoCardProps {
  title: string;
  features: ProjectFeature[];
}

export const ProjectInfoCard: React.FC<ProjectInfoCardProps> = ({ title, features }) => {
  return (
    <div className="holographic-panel p-6 h-full">
      <h2 className="text-xl font-bold text-sentinel-light-slate mb-4">{title}</h2>
      <div className="space-y-4">
        {features.map((item, index) => (
          <div key={index}>
            <h3 className="font-semibold text-sentinel-green">{item.feature}</h3>
            <p className="text-sm">{item.implementation}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
