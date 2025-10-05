import React from 'react';
import { SIMULATED_RESULTS, PROJECT_CORE_FEATURES, TECHNICAL_ARCHITECTURE, VAV_CHART_DATA, VIBRATION_DATA, ACOUSTIC_DATA, PREDICTIVE_TIMELINE, THERMAL_DATA } from './constants';
import { AlertLevel } from './types';
import { ResultsTable } from './components/ResultsTable';
import { TrackDegradationChart } from './components/TrackDegradationChart';
import { ProjectInfoCard } from './components/ProjectInfoCard';
import { ArchitectureCard } from './components/ArchitectureCard';
import { Header } from './components/Header';
import { OverviewCard } from './components/OverviewCard';
import { BellIcon, ChartBarIcon, CpuChipIcon, GlobeAltIcon, HandIcon, MicrophoneIcon } from './components/IconComponents';
import { SystemHealth } from './components/SystemHealth';
import { ThreeDVisualization } from './components/ThreeDVisualization';
import { SensorDataViewer } from './components/SensorDataViewer';
import { ImpactCard } from './components/ImpactCard';
import { AvoidedImpactReport } from './components/AvoidedImpactReport';
import { WeeklyDamageReport } from './components/WeeklyDamageReport';
import { HistoricalDataViewer } from './components/HistoricalDataViewer';


const App: React.FC = () => {

  const criticalAlerts = SIMULATED_RESULTS.filter(r => r.alertLevel === AlertLevel.CRITICAL).length;
  const warningAlerts = SIMULATED_RESULTS.filter(r => r.alertLevel === AlertLevel.WARNING).length;
  const trackAlerts = SIMULATED_RESULTS.filter(r => r.alertLevel === AlertLevel.CRITICAL || r.alertLevel === AlertLevel.WARNING);

  return (
    <div className="min-h-screen bg-sentinel-blue text-sentinel-slate font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        
        {/* Overview Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 opacity-0 animate-fadeInUp" style={{ animationDelay: '100ms' }}>
          <OverviewCard title="Active Nodes" value="1,254" icon={<CpuChipIcon />} />
          <OverviewCard title="Critical Alerts" value={criticalAlerts.toString()} icon={<BellIcon />} alertLevel={AlertLevel.CRITICAL} />
          <OverviewCard title="System Warnings" value={warningAlerts.toString()} icon={<BellIcon />} alertLevel={AlertLevel.WARNING} />
          <OverviewCard title="Segment Coverage" value="120 km" icon={<GlobeAltIcon />} />
        </section>

        {/* Main Dashboard Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-4 gap-6 opacity-0 animate-fadeInUp" style={{ animationDelay: '200ms' }}>
          {/* Left Column */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <SystemHealth />
            <SensorDataViewer vibrationData={VIBRATION_DATA} acousticData={ACOUSTIC_DATA} thermalData={THERMAL_DATA} />
          </div>

          {/* Center Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <ThreeDVisualization alerts={trackAlerts} />
             <div className="holographic-panel flex items-center justify-center p-2 gap-4 text-xs text-sentinel-slate">
                <div className="flex items-center gap-2">
                    <MicrophoneIcon />
                    <span>VOICE COMMAND: <span className="text-sentinel-green font-semibold">ACTIVE</span></span>
                </div>
                <div className="w-px h-4 bg-sentinel-slate/30"></div>
                <div className="flex items-center gap-2">
                    <HandIcon />
                    <span>ZERO-TOUCH: <span className="text-sentinel-green font-semibold">ENABLED</span></span>
                </div>
            </div>
            <ResultsTable results={SIMULATED_RESULTS} />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <TrackDegradationChart data={VAV_CHART_DATA} timeline={PREDICTIVE_TIMELINE} />
          </div>
        </section>

        {/* Impact Analysis Section */}
        <section className="mt-12 opacity-0 animate-fadeInUp" style={{ animationDelay: '300ms' }}>
           <h2 className="text-2xl font-bold text-sentinel-light-slate mb-4 text-center">Impact Analysis & Weekly Reporting</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AvoidedImpactReport />
              <WeeklyDamageReport />
            </div>
        </section>
        
        {/* Historical Data Section */}
        <section className="mt-12 opacity-0 animate-fadeInUp" style={{ animationDelay: '400ms' }}>
           <h2 className="text-2xl font-bold text-sentinel-light-slate mb-4 text-center">Historical Data Explorer</h2>
            <HistoricalDataViewer />
        </section>

        {/* Informational Sections */}
        <section className="mt-8 opacity-0 animate-fadeInUp" style={{ animationDelay: '500ms' }}>
           <h2 className="text-2xl font-bold text-sentinel-light-slate mb-4 text-center">System Architecture & Project Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ProjectInfoCard title="The Sentinel Node" features={PROJECT_CORE_FEATURES} />
              <ArchitectureCard title="Technical Architecture" layers={TECHNICAL_ARCHITECTURE} />
              <ImpactCard />
            </div>
        </section>

      </main>
    </div>
  );
};

export default App;