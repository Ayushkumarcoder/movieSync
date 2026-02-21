/** Alert severity levels */
export enum Severity {
  CRITICAL = 'critical',
  WARNING  = 'warning',
  INFO     = 'info',
}

/** Alert lifecycle states */
export enum AlertStatus {
  OPEN        = 'open',
  ESCALATED   = 'escalated',
  IN_REVIEW   = 'in_review',
  PENDING     = 'pending',
  AUTO_CLOSED = 'auto_closed',
  RESOLVED    = 'resolved',
}

/** Alert source / event modules */
export enum AlertSource {
  SPEEDING         = 'Speeding',
  HARSH_BRAKING    = 'Hard Braking Violation',
  GEOFENCE         = 'Geofence Departure',
  MAINTENANCE      = 'Maintenance Due',
  FUEL_THEFT       = 'Fuel Theft Alert',
  LOW_BATTERY      = 'Low Battery Voltage',
  FATIGUE          = 'Fatigue Detection',
  IDLE             = 'Extended Idle',
  PERFORMANCE      = 'System Performance',
  SECURITY         = 'Security Event',
}

/** Rule action types */
export enum RuleAction {
  ESCALATE         = 'Escalate',
  AUTO_CLOSE       = 'Auto-Close',
  NOTIFY_SUPERVISOR= 'Notify Supervisor',
}

/** Navigation routes */
export enum AppRoute {
  DASHBOARD          = '/',
  ANALYTICS          = '/analytics',
  RULE_CONFIGURATION = '/rules',
  ALERT_DETAIL       = '/alerts/:id',
  NOT_FOUND          = '*',
}
