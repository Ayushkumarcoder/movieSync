import { RuleAction, AlertSource } from './enums';

/** An escalation/auto-close rule */
export interface Rule {
  id: string;
  name: string;
  alertType: AlertSource;
  action: RuleAction;
  thresholdCount: number;
  timeWindowMinutes: number;
  active: boolean;
  /** Human-readable condition summary */
  condition: string;
  /** E.g., API-GATEWAY-01, POSTGRES-PROD-01 */
  target?: string;
  /** Pre-computed token for badge (CRITICAL, WARNING, INFO) */
  severity?: string;
}
