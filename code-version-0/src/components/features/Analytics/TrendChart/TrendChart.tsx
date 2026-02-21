import { useState } from 'react';
import clsx from 'clsx';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { MOCK_TREND_DAILY, MOCK_TREND_WEEKLY } from '../../../../services/api/mock/data';
import type { TrendPoint } from '../../../../services/api/mock/data';

type View = 'daily' | 'weekly';

interface SeriesConfig {
  key: keyof Omit<TrendPoint, 'label'>;
  label: string;
  color: string;
  gradientId: string;
}

const SERIES: SeriesConfig[] = [
  { key: 'total',       label: 'Total Alerts',  color: '#3b82f6', gradientId: 'gradTotal'   },
  { key: 'escalations', label: 'Escalations',   color: '#ef4444', gradientId: 'gradEsc'     },
  { key: 'autoClosed',  label: 'Auto-Closed',   color: '#6b7280', gradientId: 'gradAuto'    },
  { key: 'resolved',    label: 'Resolved',      color: '#10b981', gradientId: 'gradResolved' },
];

/** Custom tooltip showing all four series values */
function TrendTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-bg-surface border border-bg-border rounded-xl shadow-2xl px-4 py-3 min-w-[180px]">
      <p className="text-xs font-bold text-text-primary mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center justify-between gap-4 py-0.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: entry.color }} />
            <span className="text-xs text-text-muted">{entry.name}</span>
          </div>
          <span className="text-xs font-bold text-text-primary tabular-nums">{entry.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

/** Custom legend aligned to the right */
function TrendLegend({ payload }: { payload?: Array<{ value: string; color: string }> }) {
  if (!payload) return null;
  return (
    <div className="flex items-center justify-end gap-4 px-2 pt-1">
      {payload.map((entry) => (
        <div key={entry.value} className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: entry.color }} />
          <span className="text-2xs text-text-muted font-medium">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Trend Over Time chart — area chart with 4 series, daily/weekly toggle, custom tooltip.
 */
export function TrendChart() {
  const [view, setView] = useState<View>('daily');

  const data = view === 'daily' ? MOCK_TREND_DAILY : MOCK_TREND_WEEKLY;

  return (
    <div className="card p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h3 className="text-sm font-bold text-text-primary">Alert Trend Over Time</h3>
          <p className="text-xs text-text-muted mt-0.5">
            Daily counts of total alerts, escalations, auto-closures, and resolutions
          </p>
        </div>

        {/* Toggle */}
        <div className="flex items-center gap-1 bg-bg-base rounded-lg p-1 border border-bg-border">
          {(['daily', 'weekly'] as View[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={clsx(
                'px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-all',
                view === v
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-text-muted hover:text-text-primary hover:bg-bg-hover'
              )}
            >
              {v === 'daily' ? 'Daily (14d)' : 'Weekly (12w)'}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
          <defs>
            {SERIES.map((s) => (
              <linearGradient key={s.gradientId} id={s.gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={s.color} stopOpacity={0.25} />
                <stop offset="95%" stopColor={s.color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />

          <XAxis
            dataKey="label"
            tick={{ fontSize: 10, fill: '#6b7280' }}
            axisLine={false}
            tickLine={false}
            interval={view === 'daily' ? 1 : 0}
          />
          <YAxis
            tick={{ fontSize: 10, fill: '#6b7280' }}
            axisLine={false}
            tickLine={false}
            width={36}
          />

          <Tooltip
            content={<TrendTooltip />}
            cursor={{ stroke: 'rgba(255,255,255,0.08)', strokeWidth: 1 }}
          />

          <Legend content={<TrendLegend />} />

          {SERIES.map((s) => (
            <Area
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.label}
              stroke={s.color}
              strokeWidth={2}
              fill={`url(#${s.gradientId})`}
              dot={false}
              activeDot={{ r: 4, fill: s.color, strokeWidth: 0 }}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
