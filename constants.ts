import { AlertLevel, DashboardMetric, ProjectFeature, ArchitectureLayer, VAVDataPoint, SensorDataPoint, TimelineEvent, HistoricalLoss, ProjectedImpact, WeeklyReportEntry, HistoricalSensorReading } from './types';

export const SIMULATED_RESULTS: DashboardMetric[] = [
  {
    metric: 'Critical Alert',
    location: 'Monkey Hill Tunnel (Ghat Section)',
    status: 'Obstacle Detected (98% Confidence). Triggered by Visual + Ultrasonic Redundancy.',
    significance: 'Immediate safety intervention to prevent derailment/collision.',
    alertLevel: AlertLevel.CRITICAL,
    nodeId: 'ND-612',
    details: [
      { timestamp: '14:32:01', source: 'VISUAL_SENSOR', log: 'Classification confidence 98% (Type: Debris)', type: 'info' },
      { timestamp: '14:32:01', source: 'ULTRASONIC_SENSOR', log: 'Range violation detected at 2.1m', type: 'info' },
      { timestamp: '14:32:02', source: 'SYSTEM', log: 'Cross-validation successful. CRITICAL ALERT triggered.', type: 'critical' },
    ]
  },
  {
    metric: 'Track Degradation Forecast',
    location: 'Lonavala Junction Approach',
    status: 'RUL (Remaining Useful Life): 21 Days. Prediction based on consistent increase in Vertical Acceleration Variance (VAV) over 4 weeks.',
    significance: 'Prevents costly unscheduled repair. Maintenance can be scheduled before critical failure.',
    alertLevel: AlertLevel.WARNING,
    nodeId: 'ND-834',
    details: [
      { timestamp: 'W-4', source: 'VAV_MONITOR', log: 'VAV reading: 0.28g. Status: Nominal.', type: 'info' },
      { timestamp: 'W-2', source: 'VAV_MONITOR', log: 'VAV reading: 0.35g. Trend accelerating.', type: 'info' },
      { timestamp: 'Now', source: 'LSTM_PREDICTOR', log: 'VAV at 0.52g. Degradation velocity exceeds safety parameters. RUL projected: 21 days.', type: 'warning' },
    ]
  },
  {
    metric: 'Component Health',
    location: 'Pune Jn. Outbound Track 3',
    status: 'Bearing Acoustic Signature: ALERT. AI detected early-stage fatigue signature in a specific asset.',
    significance: 'Proactive component replacement, preventing in-transit failure and further track damage.',
    alertLevel: AlertLevel.WARNING,
    nodeId: 'ND-219',
    details: [
      { timestamp: 'T-12h', source: 'ACOUSTIC_SENSOR', log: 'Acoustic signature nominal. Reading: 1.3 arb. unit.', type: 'info' },
      { timestamp: 'T-2h', source: 'ACOUSTIC_SENSOR', log: 'Signature shows anomaly. Reading: 2.1 arb. unit.', type: 'info' },
      { timestamp: 'Now', source: 'EDGE_AI_CORE', log: 'Frequency spike at 3.4kHz matches bearing fatigue profile (92% confidence). ALERT issued.', type: 'warning' },
    ]
  },
  {
    metric: 'Component Overheating',
    location: 'Khandala Yard Section 5',
    status: 'Thermal Anomaly Detected: Axle Box Temperature +35°C above ambient. Indicates potential bearing failure.',
    significance: 'Early warning allows for targeted inspection and prevents potential axle seizure or derailment.',
    alertLevel: AlertLevel.WARNING,
    nodeId: 'ND-741',
    details: [
      { timestamp: 'T-45m', source: 'THERMAL_SENSOR', log: 'Temp reading: 48°C. Ambient: 25°C. Delta: 23°C.', type: 'info' },
      { timestamp: 'T-10m', source: 'THERMAL_SENSOR', log: 'Temp reading: 55°C. Ambient: 25°C. Delta: 30°C.', type: 'info' },
      { timestamp: 'Now', source: 'EDGE_AI_CORE', log: 'Temperature delta exceeds safety threshold. Heat signature consistent with bearing stress. ALERT issued.', type: 'warning' },
    ]
  },
  {
    metric: 'Financial Impact',
    location: 'Total Segment Savings (120 km)',
    status: '70% reduction in track-related failures. 25% reduction in total maintenance labor costs.',
    significance: 'Directly validates the financial ROI of the Predictive Maintenance model.',
    alertLevel: AlertLevel.INFO
  }
];

export const PROJECT_CORE_FEATURES: ProjectFeature[] = [
    {
        feature: 'Node Architecture',
        implementation: 'Self-Contained Module: All processing, sensing, and power management housed within a single, ruggedized, IP67-rated unit.'
    },
    {
        feature: 'Power Autonomy',
        implementation: 'Hybrid Energy Harvesting: Solar Photovoltaics complemented by a No-Contact Kinetic Harvester for 24/7 power.'
    },
    {
        feature: 'Edge Intelligence',
        implementation: 'NVIDIA Jetson Nano / Custom SBC: High-performance local AI pipeline reduces data transmission by >95% for real-time alerts.'
    },
    {
        feature: 'Data Backbone',
        implementation: 'LoRaWAN Mesh Network: Resilient, long-range, low-power communication with a self-healing mesh network.'
    }
];

export const TECHNICAL_ARCHITECTURE: ArchitectureLayer[] = [
    {
        layer: 'A',
        title: 'Sensor Layer (Data Acquisition)',
        components: [
            { name: 'Vibration Sensor (Accelerometer)', description: 'Monitors track stability, rail alignment, and train-induced forces.' },
            { name: 'Acoustic Sensor (MEMS Microphone Array)', description: 'Collects sound signatures for wheel and bearing health.' },
            { name: 'Visual Sensors', description: 'Provides redundant inputs for obstacle classification.' },
            { name: 'Thermal Sensor (IR Camera Array)', description: 'Detects heat anomalies in track components, indicating stress or wear.' },
        ]
    },
    {
        layer: 'B',
        title: 'Edge AI Layer (Fusion & Prediction)',
        components: [
            { name: 'Multi-Modal Sensor Fusion Engine', description: 'Integrates data from all sensors, achieving a confidence score exceeding 98%.' },
            { name: 'Predictive Maintenance (LSTM Model)', description: 'Analyzes sequential data to forecast track degradation.' },
            { name: 'Real-Time Classification (YOLO Model)', description: 'Instantly classifies objects on the track.' },
        ]
    },
     {
        layer: 'C',
        title: 'Communication & Command',
        components: [
            { name: 'Node-to-Node (Mesh)', description: 'Peer-to-peer LoRaWAN for network resilience.' },
            { name: 'Gateway-to-Cloud', description: 'Immediate critical alerts and routine health reports sent via 4G/5G.' },
            { name: 'Network Triangulation', description: 'Pinpoints alert locations using signal strength between nodes, eliminating GPS dependency.' },
        ]
    }
];

export const VAV_CHART_DATA: VAVDataPoint[] = [
  { day: 1, vav: 0.21 },
  { day: 4, vav: 0.23 },
  { day: 7, vav: 0.22 },
  { day: 10, vav: 0.25 },
  { day: 13, vav: 0.28 },
  { day: 16, vav: 0.31 },
  { day: 19, vav: 0.35 },
  { day: 22, vav: 0.40 },
  { day: 25, vav: 0.44 },
  { day: 28, vav: 0.52 },
];

export const VIBRATION_DATA: SensorDataPoint[] = [
    { x: '1s', y: 0.2 }, { x: '2s', y: 0.3 }, { x: '3s', y: -0.1 }, { x: '4s', y: 0.5 }, { x: '5s', y: -0.2 }, { x: '6s', y: 0.1 }, { x: '7s', y: 0.4 },
];

export const ACOUSTIC_DATA: SensorDataPoint[] = [
    { x: '1s', y: 1.2 }, { x: '2s', y: 1.5 }, { x: '3s', y: 1.1 }, { x: '4s', y: 1.8 }, { x: '5s', y: 1.3 }, { x: '6s', y: 1.6 }, { x: '7s', y: 1.9 },
];

export const THERMAL_DATA: SensorDataPoint[] = [
    { x: '1s', y: 45.2 }, { x: '2s', y: 45.3 }, { x: '3s', y: 45.1 }, { x: '4s', y: 55.8 }, { x: '5s', y: 46.2 }, { x: '6s', y: 45.6 }, { x: '7s', y: 45.9 },
];


export const PREDICTIVE_TIMELINE: TimelineEvent[] = [
    { time: 'T-21 Days', label: 'Initiate Planning', level: AlertLevel.INFO },
    { time: 'T-7 Days', label: 'Schedule Maintenance', level: AlertLevel.WARNING },
    { time: 'T-24 Hours', label: 'Final Check Recommended', level: AlertLevel.CRITICAL },
];

export const DEGRADATION_DETAIL_DATA: SensorDataPoint[] = [
    { x: 'W-4', y: 0.28 }, { x: 'W-3', y: 0.31 }, { x: 'W-2', y: 0.35 }, { x: 'W-1', y: 0.44 }, { x: 'Now', y: 0.52 },
];

export const ACOUSTIC_DETAIL_DATA: SensorDataPoint[] = [
    { x: '12h', y: 1.3 }, { x: '10h', y: 1.4 }, { x: '8h', y: 1.5 }, { x: '6h', y: 1.8 }, { x: '4h', y: 1.9 }, { x: '2h', y: 2.1 }, { x: 'Now', y: 2.4 },
];

export const HISTORICAL_LOSSES: HistoricalLoss[] = [
  { metric: 'Total Financial Loss', historicalData: '₹86,486 crore (2000-2016)', avgLoss: '∼₹31 crore / accident' },
  { metric: 'Total Casualties', historicalData: '∼3,879 people (2000-2016)', avgLoss: '∼0.76 killed / accident' },
  { metric: 'Property Damage', historicalData: '₹313 crore (2019–2024)', avgLoss: '∼₹62.6 crore / year' },
];

export const PROJECTED_IMPACT: ProjectedImpact[] = [
  { scenario: 'Avoided Accidents', metric: 'Reduction in Failures', status: 'Aims to prevent a significant portion of 370 rail failures & 289 rail fractures reported in 2024–2025.' },
  { scenario: 'Avoided Casualties', metric: 'Lives Saved', status: 'Preventing one major derailment provides an invaluable return on investment.' },
  { scenario: 'Avoided Financial Loss', metric: 'Property & Downtime Savings', status: 'A single major derailment prevention could avoid ∼₹150 crore in damages and disruption.' },
];

export const WEEKLY_DAMAGE_REPORT: WeeklyReportEntry[] = [
  { location: 'Lonavala Ghat (ND-405)', predictiveStatus: 'Alert: High Risk (RUL 12 Days). 85% probability of fatigue failure within 3 weeks.', anomalyCount: 3, recommendedAction: 'CRITICAL: Schedule Track/Fastener Replacement by 2025-11-01.', alertLevel: AlertLevel.CRITICAL },
  { location: 'Karjat Yard Approach (ND-510)', predictiveStatus: 'Warning: Medium Risk. Vibration trend shows consistent ↑15% deviation.', anomalyCount: 0, recommendedAction: 'INSPECT: Utilize Drone/Patrol Team for visual confirmation within 7 days.', alertLevel: AlertLevel.WARNING },
  { location: 'Shivajinagar - Pune (ND-220)', predictiveStatus: 'Normal. Baseline stability maintained.', anomalyCount: 0, recommendedAction: 'Routine Monitoring.', alertLevel: AlertLevel.HEALTHY },
];

const generateHistoricalData = (): HistoricalSensorReading[] => {
  const data: HistoricalSensorReading[] = [];
  const now = new Date('2025-10-22T12:00:00.000Z').getTime();
  const threeDays = 3 * 24 * 60 * 60 * 1000;

  for (let i = 0; i < 200; i++) {
    const timestamp = new Date(now - Math.random() * threeDays);

    // Vibration data
    data.push({
      timestamp: timestamp.toISOString(),
      sensorType: 'Vibration',
      value: Number((0.2 + Math.random() * 0.4 + Math.sin(i / 20) * 0.1).toFixed(3)),
    });

    // Acoustic data
    data.push({
      timestamp: timestamp.toISOString(),
      sensorType: 'Acoustic',
      value: Number((1.2 + Math.random() * 0.8 + Math.cos(i / 15) * 0.2).toFixed(3)),
    });
    
    // Thermal data - baseline around 45-50C with some spikes
    let thermalValue = 48 + Math.random() * 4 + Math.sin(i / 10) * 2;
    // Introduce some anomalies
    if (Math.random() < 0.05) { // 5% chance of an anomaly
        thermalValue += 20 + Math.random() * 10;
    }
    data.push({
        timestamp: timestamp.toISOString(),
        sensorType: 'Thermal',
        value: Number(thermalValue.toFixed(3)),
    });
  }
  
  // Add some discrete Visual events
  for (let i = 0; i < 5; i++) {
     const timestamp = new Date(now - Math.random() * threeDays);
     data.push({
      timestamp: timestamp.toISOString(),
      sensorType: 'Visual',
      value: 1,
      details: 'Anomaly Detected: Minor Debris',
    });
  }

  return data.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
};

export const HISTORICAL_SENSOR_DATA: HistoricalSensorReading[] = generateHistoricalData();