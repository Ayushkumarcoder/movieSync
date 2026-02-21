import { Severity, AlertStatus, AlertSource } from './enums';

/** Individual alert record */
export interface Alert {
  id: string;
  severity: Severity;
  /** Asset/vehicle identifier and driver */
  asset: string;
  driver: string;
  vehicleId: string;
  eventType: string;
  time: string;
  /** ISO timestamp */
  timestamp: string;
  status: AlertStatus;
  location?: string;
  /** Rule that triggered this alert */
  triggeredRule?: string;
}

/** KPI metric for dashboard cards */
export interface KPIMetric {
  label: string;
  value: number;
  trend: number;     // percentage change
  trendUp: boolean;
  sparkline: number[];
}

/** Top offender (driver with most alerts) */
export interface TopOffender {
  rank: number;
  name: string;
  vehicleId: string;
  totalAlerts: number;
  critical: number;
  warning: number;
  info: number;
}

/** Auto-closed alert log entry */
export interface AutoClosedLog {
  id: string;
  alertId?: string;        // links back to a full Alert for drill-down
  label: string;
  reason: string;
  closedAt: string;
  closedAtTs: number;      // epoch ms for filtering
  severity: Severity;
}

/** Timeline event within an alert's lifecycle */
export interface TimelineEvent {
  state: AlertStatus;
  timestamp: string;
  description: string;
  extra?: string;
  actor?: string;
  isAutomatic: boolean;
}

// ── Type-specific metadata ──────────────────────────────────────

export interface SpeedingMeta {
  kind: 'speeding';
  currentSpeed: number;
  speedLimit: number;
  durationSeconds: number;
  location: string;
}

export interface MaintenanceMeta {
  kind: 'maintenance';
  documentName: string;
  expiryDate: string;
  daysOverdue: number;
}

export interface FuelTheftMeta {
  kind: 'fuel_theft';
  fuelLost: string;
  location: string;
  sensorId: string;
}

export interface HarshBrakingMeta {
  kind: 'harsh_braking';
  gForce: number;
  initialSpeed: number;
  finalSpeed: number;
  durationSeconds: number;
}

export interface GenericMeta {
  kind: 'generic';
  [key: string]: string | number | undefined;
}

export type TypeSpecificMeta =
  | SpeedingMeta
  | MaintenanceMeta
  | FuelTheftMeta
  | HarshBrakingMeta
  | GenericMeta;

/** Full alert detail — extends Alert with timeline + type metadata */
export interface AlertDetail extends Alert {
  alertSource: AlertSource;
  confidenceScore?: number;
  timeline: TimelineEvent[];
  typeSpecificMeta: TypeSpecificMeta;
  notes?: string;
}
