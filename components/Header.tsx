import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-sentinel-blue/80 backdrop-blur-sm sticky top-0 z-10 shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center">
        <span className="text-4xl" role="img" aria-label="train emoji">🚆</span>
        <h1 className="text-2xl md:text-3xl font-bold text-sentinel-light-slate ml-3">
          Autonomous Indian Rail Sentinel (A.I.R.S.)
        </h1>
      </div>
    </header>
  );
};