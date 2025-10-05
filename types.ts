export enum AlertLevel {
  CRITICAL = 'CRITICAL',
  WARNING = 'WARNING',
  INFO = 'INFO',
  HEALTHY = 'HEALTHY'
}

export interface DetailLog {
  timestamp: string;
  source: string;
  log: string;
  type: 'info' | 'warning' | 'critical';
}

export interface DashboardMetric {
  metric: string;
  location: string;
  status: string;
  significance: string;
  alertLevel: AlertLevel;
  details?: DetailLog[];
  nodeId?: string;
}

export interface ProjectFeature {
  feature: string;
  implementation: string;
}

export interface ArchitectureLayer {
  layer: string;
  title: string;
  components: {
    name: string;
    description: string;
  }[];
}

export interface VAVDataPoint {
  day: number;
  vav: number;
}

export interface SensorDataPoint {
  x: string | number;
  y: number;
}

export interface TimelineEvent {
  time: string;
  label: string;
  level: AlertLevel;
}

export interface HistoricalLoss {
  metric: string;
  historicalData: string;
  avgLoss: string;
}

export interface ProjectedImpact {
  scenario: string;
  metric: string;
  status: string;
}

export interface WeeklyReportEntry {
  location: string;
  predictiveStatus: string;
  anomalyCount: number;
  recommendedAction: string;
  alertLevel: AlertLevel;
}

export interface HistoricalSensorReading {
  timestamp: string; // ISO string e.g., '2025-10-19T10:00:00.000Z'
  sensorType: 'Vibration' | 'Acoustic' | 'Visual' | 'Thermal';
  value: number;
  details?: string;
}