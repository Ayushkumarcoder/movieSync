import clsx from 'clsx';
import { Severity, AlertStatus } from '../../../types/enums';

type BadgeVariant = Severity | AlertStatus | 'default';

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}

const VARIANT_MAP: Record<string, string> = {
  [Severity.CRITICAL]:    'badge-critical',
  [Severity.WARNING]:     'badge-warning',
  [Severity.INFO]:        'badge-info',
  [AlertStatus.RESOLVED]: 'badge-success',
  [AlertStatus.ESCALATED]:'badge-escalated',
  [AlertStatus.OPEN]:     'badge-info',
  [AlertStatus.IN_REVIEW]:'badge-review',
  [AlertStatus.PENDING]:  'badge-pending',
  [AlertStatus.AUTO_CLOSED]:'badge-muted',
  default: 'badge-muted',
};

const DOT_MAP: Record<string, string> = {
  [Severity.CRITICAL]:    'bg-red-400',
  [Severity.WARNING]:     'bg-amber-400',
  [Severity.INFO]:        'bg-blue-400',
  [AlertStatus.ESCALATED]:'bg-red-400',
  [AlertStatus.IN_REVIEW]:'bg-amber-400',
  [AlertStatus.PENDING]:  'bg-blue-400',
  [AlertStatus.RESOLVED]: 'bg-emerald-400',
  [AlertStatus.AUTO_CLOSED]:'bg-gray-400',
  default: 'bg-gray-400',
};

/**
 * Badge component with 4 severity variants and optional status dot.
 */
export function Badge({ variant, children, dot, className }: BadgeProps) {
  const cls = VARIANT_MAP[variant] ?? VARIANT_MAP.default;
  const dotCls = DOT_MAP[variant] ?? DOT_MAP.default;

  return (
    <span className={clsx('badge', cls, className)}>
      {dot && <span className={clsx('w-1.5 h-1.5 rounded-full flex-shrink-0', dotCls)} />}
      {children}
    </span>
  );
}
