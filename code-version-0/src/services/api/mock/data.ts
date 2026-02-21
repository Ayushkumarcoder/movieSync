import { Severity, AlertStatus, AlertSource, RuleAction } from '../../../types/enums';
import type {
  Alert,
  KPIMetric,
  TopOffender,
  AutoClosedLog,
  AlertDetail,
} from '../../../types/alert.types';
import type { Rule } from '../../../types/rule.types';

const NOW = Date.now();
const mins = (n: number) => new Date(NOW - n * 60_000).toISOString();
const hrs  = (n: number) => new Date(NOW - n * 3_600_000).toISOString();

// ── Mock Alerts ────────────────────────────────────────────
export const MOCK_ALERTS: Alert[] = [
  {
    id: 'ALT-9982',
    severity: Severity.CRITICAL,
    asset: 'T-9982 (Heavy Rig)',
    driver: 'Marcus Sterling',
    vehicleId: 'V-1092',
    eventType: AlertSource.HARSH_BRAKING,
    time: '2 mins ago',
    timestamp: mins(2),
    status: AlertStatus.ESCALATED,
    location: 'NH-48, Km 142',
    triggeredRule: 'RULE-BRK-001',
  },
  {
    id: 'ALT-0401',
    severity: Severity.WARNING,
    asset: 'V-401 (Delivery)',
    driver: 'Elena Rossi',
    vehicleId: 'T-4401',
    eventType: AlertSource.GEOFENCE,
    time: '14 mins ago',
    timestamp: mins(14),
    status: AlertStatus.IN_REVIEW,
    location: 'Zone: A-1',
    triggeredRule: 'RULE-GEO-003',
  },
  {
    id: 'ALT-1120',
    severity: Severity.INFO,
    asset: 'T-1120 (Trailer)',
    driver: 'Sarah Jenkins',
    vehicleId: 'T-1120',
    eventType: AlertSource.MAINTENANCE,
    time: '42 mins ago',
    timestamp: mins(42),
    status: AlertStatus.PENDING,
    location: 'Depot Bay 3',
  },
  {
    id: 'ALT-0882',
    severity: Severity.CRITICAL,
    asset: 'X-882 (Excavator)',
    driver: 'System Link',
    vehicleId: 'X-882',
    eventType: AlertSource.FUEL_THEFT,
    time: '1 hour ago',
    timestamp: hrs(1),
    status: AlertStatus.ESCALATED,
    location: 'Yard C',
    triggeredRule: 'RULE-FUL-002',
  },
  {
    id: 'ALT-0102',
    severity: Severity.WARNING,
    asset: 'V-102 (Van)',
    driver: 'Dave Chappell',
    vehicleId: 'V-998',
    eventType: AlertSource.LOW_BATTERY,
    time: '3 hours ago',
    timestamp: hrs(3),
    status: AlertStatus.IN_REVIEW,
    location: 'Site B',
  },
  {
    id: 'ALT-0553',
    severity: Severity.INFO,
    asset: 'M-553 (Mixer)',
    driver: 'Priya Nair',
    vehicleId: 'M-553',
    eventType: AlertSource.IDLE,
    time: '4 hours ago',
    timestamp: hrs(4),
    status: AlertStatus.PENDING,
    location: 'Zone B-4',
  },
  {
    id: 'ALT-0774',
    severity: Severity.WARNING,
    asset: 'V-774 (Delivery)',
    driver: 'Amir Patel',
    vehicleId: 'V-774',
    eventType: AlertSource.SPEEDING,
    time: '5 hours ago',
    timestamp: hrs(5),
    status: AlertStatus.IN_REVIEW,
    location: 'Highway 9',
    triggeredRule: 'RULE-SPD-002',
  },
];

// ── Alert Detail Records (full AlertDetail per alert id) ────
export const MOCK_ALERT_DETAILS: Record<string, AlertDetail> = {
  'ALT-9982': {
    ...MOCK_ALERTS[0],
    alertSource: AlertSource.HARSH_BRAKING,
    confidenceScore: 97.4,
    triggeredRule: 'RULE-BRK-001',
    notes: 'Driver responded to an obstacle; under investigation.',
    typeSpecificMeta: {
      kind: 'harsh_braking',
      gForce: 0.82,
      initialSpeed: 72,
      finalSpeed: 11,
      durationSeconds: 2.6,
    },
    timeline: [
      {
        state: AlertStatus.OPEN,
        timestamp: mins(2),
        description: 'Alert triggered by G-Force sensor exceeding 0.65 G threshold.',
        extra: 'G-Force: 0.82 — Initial speed 72 km/h → 11 km/h in 2.6 s',
        actor: 'System',
        isAutomatic: true,
      },
      {
        state: AlertStatus.ESCALATED,
        timestamp: mins(1),
        description: 'Auto-escalated: No operator acknowledgement within 60-second SLA window.',
        extra: 'RULE: SLA_AUTO_LEVEL_1',
        actor: 'System',
        isAutomatic: true,
      },
    ],
  },

  'ALT-0401': {
    ...MOCK_ALERTS[1],
    alertSource: AlertSource.GEOFENCE,
    confidenceScore: 91.0,
    triggeredRule: 'RULE-GEO-003',
    typeSpecificMeta: {
      kind: 'generic',
      zone: 'Zone A-1',
      deviation: '1.2 km outside boundary',
      geofenceId: 'GEO-1044',
    },
    timeline: [
      {
        state: AlertStatus.OPEN,
        timestamp: mins(14),
        description: 'Vehicle V-401 departed authorised geofence Zone A-1.',
        extra: 'Deviation: 1.2 km outside boundary',
        actor: 'System',
        isAutomatic: true,
      },
      {
        state: AlertStatus.IN_REVIEW,
        timestamp: mins(10),
        description: 'Dispatcher Priya Nair began investigation.',
        actor: 'Priya Nair',
        isAutomatic: false,
      },
    ],
  },

  'ALT-1120': {
    ...MOCK_ALERTS[2],
    alertSource: AlertSource.MAINTENANCE,
    confidenceScore: 100,
    typeSpecificMeta: {
      kind: 'maintenance',
      documentName: 'Annual Roadworthiness Certificate',
      expiryDate: '2026-02-10',
      daysOverdue: 10,
    },
    timeline: [
      {
        state: AlertStatus.OPEN,
        timestamp: mins(42),
        description: 'Compliance document "Annual Roadworthiness Certificate" expired 10 days ago.',
        extra: 'Expiry: 2026-02-10',
        actor: 'Compliance Engine',
        isAutomatic: true,
      },
      {
        state: AlertStatus.PENDING,
        timestamp: mins(38),
        description: 'Assigned to Fleet Compliance team for document renewal.',
        actor: 'System',
        isAutomatic: true,
      },
    ],
  },

  'ALT-0882': {
    ...MOCK_ALERTS[3],
    alertSource: AlertSource.FUEL_THEFT,
    confidenceScore: 88.5,
    triggeredRule: 'RULE-FUL-002',
    typeSpecificMeta: {
      kind: 'fuel_theft',
      fuelLost: '42 L',
      location: 'Yard C — Bay 7',
      sensorId: 'FLW-0882-A',
    },
    timeline: [
      {
        state: AlertStatus.OPEN,
        timestamp: hrs(1),
        description: 'Flow sensor FLW-0882-A detected abnormal fuel drain of 42 L in 8 minutes.',
        extra: 'Sensor: FLW-0882-A | Volume: 42 L',
        actor: 'IoT Gateway',
        isAutomatic: true,
      },
      {
        state: AlertStatus.ESCALATED,
        timestamp: new Date(NOW - 55 * 60_000).toISOString(),
        description: 'Escalated to Security Supervisor: anomalous drain rate exceeds RULE-FUL-002 threshold.',
        extra: 'RULE: RULE-FUL-002',
        actor: 'System',
        isAutomatic: true,
      },
    ],
  },

  'ALT-0774': {
    ...MOCK_ALERTS[6],
    alertSource: AlertSource.SPEEDING,
    confidenceScore: 99.1,
    triggeredRule: 'RULE-SPD-002',
    typeSpecificMeta: {
      kind: 'speeding',
      currentSpeed: 112,
      speedLimit: 80,
      durationSeconds: 94,
      location: 'Highway 9, Km 33',
    },
    timeline: [
      {
        state: AlertStatus.OPEN,
        timestamp: hrs(5),
        description: 'Vehicle exceeded speed limit by 32 km/h for 94 seconds.',
        extra: 'Speed: 112 km/h | Limit: 80 km/h',
        actor: 'GPS Tracker',
        isAutomatic: true,
      },
      {
        state: AlertStatus.IN_REVIEW,
        timestamp: new Date(NOW - 4.5 * 3_600_000).toISOString(),
        description: 'Under review by Dispatcher Marcus C.',
        actor: 'Marcus C.',
        isAutomatic: false,
      },
    ],
  },
};

// ── KPI Metrics ─────────────────────────────────────────────
export const MOCK_KPI: KPIMetric[] = [
  {
    label: 'TOTAL OPEN ALERTS',
    value: 1284,
    trend: 12.5,
    trendUp: true,
    sparkline: [60, 80, 70, 110, 95, 130, 150, 140, 160, 200, 210, 247, 260, 280, 310],
  },
  {
    label: 'CRITICAL ESCALATED',
    value: 42,
    trend: 5,
    trendUp: true,
    sparkline: [5, 8, 6, 12, 10, 18, 14, 22, 19, 28, 33, 30, 38, 40, 42],
  },
  {
    label: 'SYSTEM AUTO-CLOSED',
    value: 893,
    trend: -8.2,
    trendUp: false,
    sparkline: [70, 110, 140, 180, 160, 120, 200, 170, 150, 180, 170, 160, 130, 100, 90],
  },
  {
    label: 'PENDING RESOLUTION',
    value: 349,
    trend: 2.1,
    trendUp: true,
    sparkline: [40, 35, 50, 38, 45, 60, 55, 68, 72, 80, 85, 78, 90, 100, 110],
  },
];

// ── Top Offenders ────────────────────────────────────────────
export const MOCK_OFFENDERS: TopOffender[] = [
  { rank: 1, name: 'Marcus Sterling', vehicleId: 'V-1092', totalAlerts: 24, critical: 10, warning: 10, info: 4 },
  { rank: 2, name: 'Elena Rossi',     vehicleId: 'T-4401', totalAlerts: 18, critical: 5,  warning: 9,  info: 4 },
  { rank: 3, name: 'Sarah Jenkins',   vehicleId: 'T-1120', totalAlerts: 12, critical: 2,  warning: 6,  info: 4 },
  { rank: 4, name: 'Mike Wazowski',   vehicleId: 'V-998',  totalAlerts: 9,  critical: 1,  warning: 5,  info: 3 },
];

// ── Auto-Closed Logs ─────────────────────────────────────────
export const MOCK_AUTO_CLOSED: AutoClosedLog[] = [
  {
    id: 'ACL-001',
    alertId: 'ALT-0774',
    label: 'Speeding (Zone: A-1)',
    reason: 'System Calibration',
    closedAt: '12:04 PM',
    closedAtTs: NOW - 2 * 3_600_000,
    severity: Severity.WARNING,
  },
  {
    id: 'ACL-002',
    label: 'Idling (Over 15min)',
    reason: 'False Positive (Stopover)',
    closedAt: '11:45 AM',
    closedAtTs: NOW - 3 * 3_600_000,
    severity: Severity.INFO,
  },
  {
    id: 'ACL-003',
    label: 'Route Deviation',
    reason: 'Rule Match (Detour)',
    closedAt: '11:12 AM',
    closedAtTs: NOW - 4 * 3_600_000,
    severity: Severity.WARNING,
  },
  {
    id: 'ACL-004',
    label: 'Signal Loss (V-401)',
    reason: 'Timeout (Resumed)',
    closedAt: '10:55 AM',
    closedAtTs: NOW - 5 * 3_600_000,
    severity: Severity.CRITICAL,
  },
  {
    id: 'ACL-005',
    label: 'Low Battery (V-102)',
    reason: 'Auto-resolved on charge',
    closedAt: 'Yesterday',
    closedAtTs: NOW - 26 * 3_600_000,
    severity: Severity.INFO,
  },
  {
    id: 'ACL-006',
    label: 'Geofence Departure',
    reason: 'Operator approved detour',
    closedAt: 'Yesterday',
    closedAtTs: NOW - 30 * 3_600_000,
    severity: Severity.WARNING,
  },
];

// ── Rules ────────────────────────────────────────────────────
export const MOCK_RULES: Rule[] = [
  { id: 'RULE-LAT-001', name: 'Latency Spike Detected', alertType: AlertSource.PERFORMANCE, action: RuleAction.ESCALATE, thresholdCount: 3, timeWindowMinutes: 1, active: true, condition: 'Escalate if p95 response > 500ms for 3\nconsecutive intervals (60s)', target: 'API-GATEWAY-01', severity: 'CRITICAL' },
  { id: 'RULE-MEM-002', name: 'Memory Leak Warning',    alertType: AlertSource.PERFORMANCE, action: RuleAction.NOTIFY_SUPERVISOR, thresholdCount: 1, timeWindowMinutes: 240, active: true, condition: 'Trigger if heap usage trend > 20% hourly\ngrowth over 4h period', target: 'K8S-WORKER-NODES', severity: 'WARNING' },
  { id: 'RULE-ATH-001', name: 'Auth Failure Threshold', alertType: AlertSource.SECURITY,    action: RuleAction.NOTIFY_SUPERVISOR, thresholdCount: 50, timeWindowMinutes: 1,  active: false, condition: 'Log notification if global auth failures > 50\nper minute', target: 'USER-AUTH-SERVICE', severity: 'INFO' },
  { id: 'RULE-DBP-001', name: 'Database Conn. Pool',    alertType: AlertSource.PERFORMANCE, action: RuleAction.ESCALATE, thresholdCount: 1, timeWindowMinutes: 1,  active: true, condition: 'Immediate priority 1 if pool utilization >\n95% for 10s', target: 'POSTGRES-PROD-01', severity: 'CRITICAL' },
  { id: 'RULE-DSK-001', name: 'Disk Space > 90%',       alertType: AlertSource.MAINTENANCE, action: RuleAction.NOTIFY_SUPERVISOR, thresholdCount: 1, timeWindowMinutes: 15, active: true, condition: 'Alert if persistent > 90% for 15min on any\nmount point', target: 'STORAGE-CLUSTER', severity: 'WARNING' },
  { id: 'RULE-SEC-002', name: 'New Security Scan Rule', alertType: AlertSource.SECURITY,    action: RuleAction.AUTO_CLOSE, thresholdCount: 1, timeWindowMinutes: 60, active: false, condition: 'Logic definition pending review...', target: 'IN PROGRESS...', severity: 'DRAFT' },
];

// ── Analytics: Trend Over Time ────────────────────────────────

export interface TrendPoint {
  label: string;   // "Feb 7", "Week 1", etc.
  total: number;
  escalations: number;
  autoClosed: number;
  resolved: number;
}

// 14-day daily series (most recent last = right edge of chart)
export const MOCK_TREND_DAILY: TrendPoint[] = [
  { label: 'Feb 7',  total: 98,  escalations: 12, autoClosed: 34, resolved: 28 },
  { label: 'Feb 8',  total: 112, escalations: 18, autoClosed: 40, resolved: 31 },
  { label: 'Feb 9',  total: 87,  escalations: 9,  autoClosed: 29, resolved: 22 },
  { label: 'Feb 10', total: 134, escalations: 22, autoClosed: 55, resolved: 41 },
  { label: 'Feb 11', total: 91,  escalations: 11, autoClosed: 38, resolved: 27 },
  { label: 'Feb 12', total: 76,  escalations: 7,  autoClosed: 31, resolved: 18 },
  { label: 'Feb 13', total: 82,  escalations: 14, autoClosed: 28, resolved: 23 },
  { label: 'Feb 14', total: 149, escalations: 31, autoClosed: 62, resolved: 48 },
  { label: 'Feb 15', total: 128, escalations: 24, autoClosed: 51, resolved: 39 },
  { label: 'Feb 16', total: 107, escalations: 19, autoClosed: 45, resolved: 35 },
  { label: 'Feb 17', total: 163, escalations: 38, autoClosed: 70, resolved: 53 },
  { label: 'Feb 18', total: 142, escalations: 29, autoClosed: 61, resolved: 44 },
  { label: 'Feb 19', total: 118, escalations: 21, autoClosed: 49, resolved: 36 },
  { label: 'Feb 20', total: 156, escalations: 42, autoClosed: 67, resolved: 51 },
];

// 12-week weekly series
export const MOCK_TREND_WEEKLY: TrendPoint[] = [
  { label: 'Wk 1',  total: 512,  escalations: 68,  autoClosed: 201, resolved: 174 },
  { label: 'Wk 2',  total: 489,  escalations: 55,  autoClosed: 188, resolved: 161 },
  { label: 'Wk 3',  total: 631,  escalations: 92,  autoClosed: 260, resolved: 198 },
  { label: 'Wk 4',  total: 574,  escalations: 78,  autoClosed: 234, resolved: 181 },
  { label: 'Wk 5',  total: 698,  escalations: 105, autoClosed: 290, resolved: 217 },
  { label: 'Wk 6',  total: 542,  escalations: 71,  autoClosed: 219, resolved: 172 },
  { label: 'Wk 7',  total: 719,  escalations: 118, autoClosed: 298, resolved: 231 },
  { label: 'Wk 8',  total: 661,  escalations: 98,  autoClosed: 272, resolved: 208 },
  { label: 'Wk 9',  total: 784,  escalations: 131, autoClosed: 324, resolved: 248 },
  { label: 'Wk 10', total: 748,  escalations: 124, autoClosed: 309, resolved: 237 },
  { label: 'Wk 11', total: 811,  escalations: 142, autoClosed: 338, resolved: 259 },
  { label: 'Wk 12', total: 893,  escalations: 168, autoClosed: 374, resolved: 286 },
];

// ── Analytics: Source Distribution ───────────────────────────

export interface SourceDistPoint {
  source: string;
  count: number;
}

export const MOCK_SOURCE_DIST: SourceDistPoint[] = [
  { source: 'Speeding',      count: 312 },
  { source: 'Geofence',      count: 228 },
  { source: 'Harsh Braking', count: 189 },
  { source: 'Low Battery',   count: 145 },
  { source: 'Idling',        count: 128 },
  { source: 'Fatigue',       count: 97  },
  { source: 'Fuel Theft',    count: 74  },
  { source: 'Maintenance',   count: 61  },
];
