import type { KPIMetric } from '../../../../types/alert.types';
import clsx from 'clsx';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

interface KPICardProps {
  metric: KPIMetric;
  accentColor: 'blue' | 'red' | 'green' | 'amber';
  icon: React.ReactNode;
}

const ACCENT = {
  blue:  { border: 'border-t-blue-500',    icon: 'bg-blue-500/10 text-blue-400',     trend: 'text-blue-400',    chart: '#3B82F6', fill: '#3B82F6' },
  red:   { border: 'border-t-red-500',     icon: 'bg-red-500/10 text-red-400',       trend: 'text-red-400',     chart: '#EF4444', fill: '#EF4444' },
  green: { border: 'border-t-emerald-500', icon: 'bg-emerald-500/10 text-emerald-400', trend: 'text-emerald-400', chart: '#10B981', fill: '#10B981' },
  amber: { border: 'border-t-amber-500',   icon: 'bg-amber-500/10 text-amber-400',   trend: 'text-amber-400',   chart: '#F59E0B', fill: '#F59E0B' },
};

/**
 * KPI dashboard card with Recharts sparkline and trend indicator.
 */
export function KPICard({ metric, accentColor, icon }: KPICardProps) {
  const a = ACCENT[accentColor];
  const isUp = metric.trendUp;
  const trendSign = isUp ? '▲' : '▼';
  const trendColor = isUp ? 'text-emerald-400' : 'text-red-400';

  // Convert flat sparkline array into Recharts-friendly data
  const chartData = metric.sparkline.map((v, i) => ({ i, v }));

  return (
    <div className={clsx('card border-t-2 p-3 flex flex-col gap-2 hover:bg-bg-hover transition-colors', a.border)}>
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-2xs font-semibold text-text-muted uppercase tracking-wider mb-0.5 truncate">
            {metric.label}
          </p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-text-primary leading-none tabular-nums">
              {metric.value.toLocaleString()}
            </span>
            {accentColor === 'red' && (
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 alert-pulse" />
            )}
          </div>
        </div>
        <div className={clsx('flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0', a.icon)}>
          {icon}
        </div>
      </div>

      {/* Trend text */}
      <div className="flex items-center gap-1">
        <span className={clsx('text-2xs font-semibold', trendColor)}>
          {trendSign} {Math.abs(metric.trend)}%
        </span>
        <span className="text-2xs text-text-muted">vs yesterday</span>
      </div>

      {/* Recharts sparkline */}
      <div className="h-10 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`grad-${accentColor}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={a.fill} stopOpacity={0.3} />
                <stop offset="95%" stopColor={a.fill} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <Tooltip
              contentStyle={{
                background: 'var(--color-bg-surface)',
                border: '1px solid var(--color-bg-border)',
                borderRadius: '6px',
                fontSize: '11px',
                padding: '4px 8px',
                color: 'var(--color-text-primary)',
              }}
              formatter={(val: number) => [val, '']}
              labelFormatter={() => ''}
            />
            <Area
              type="monotone"
              dataKey="v"
              stroke={a.chart}
              strokeWidth={1.5}
              fill={`url(#grad-${accentColor})`}
              dot={false}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
