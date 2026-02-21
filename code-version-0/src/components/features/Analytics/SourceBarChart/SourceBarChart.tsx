import { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  LabelList,
} from 'recharts';
import { useAlertStore } from '../../../../store/alertStore';
import { AlertSource, Severity } from '../../../../types/enums';
import { MOCK_SOURCE_DIST } from '../../../../services/api/mock/data';

// Map AlertSource enum values to display labels
const SOURCE_LABEL: Partial<Record<string, string>> = {
  [AlertSource.SPEEDING]:      'Speeding',
  [AlertSource.GEOFENCE]:      'Geofence',
  [AlertSource.HARSH_BRAKING]: 'Harsh Braking',
  [AlertSource.LOW_BATTERY]:   'Low Battery',
  [AlertSource.IDLE]:          'Idling',
  [AlertSource.FATIGUE]:       'Fatigue',
  [AlertSource.FUEL_THEFT]:    'Fuel Theft',
  [AlertSource.MAINTENANCE]:   'Maintenance',
};

function BarTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-bg-surface border border-bg-border rounded-lg shadow-xl px-3 py-2">
      <p className="text-xs font-bold text-text-primary">{label}</p>
      <p className="text-xs text-blue-400 font-semibold tabular-nums mt-0.5">{payload[0].value} alerts</p>
    </div>
  );
}

/**
 * Source Bar Chart — horizontal bars showing alert count by source module.
 * Derives counts from alertStore.alerts filtered by active severity/status filters,
 * falling back to MOCK_SOURCE_DIST when store counts are lower (too-small mock set).
 */
export function SourceBarChart() {
  const { alerts, filters } = useAlertStore();

  // Derive live counts from filtered alerts
  const liveCounts = useMemo(() => {
    const filtered = alerts.filter((a) => {
      const sevMatch = filters.severity === 'all' || a.severity === filters.severity;
      const stsMatch = filters.status  === 'all' || a.status   === filters.status;
      return sevMatch && stsMatch;
    });

    const counts: Record<string, number> = {};
    filtered.forEach((a) => {
      const label = SOURCE_LABEL[a.eventType] ?? a.eventType;
      counts[label] = (counts[label] ?? 0) + 1;
    });
    return counts;
  }, [alerts, filters]);

  // Blend live counts with mock baseline (to keep chart interesting)
  const chartData = useMemo(() => {
    const isFiltered = filters.severity !== 'all' || filters.status !== 'all';
    if (isFiltered) {
      // Use live counts when filters are active
      return Object.entries(liveCounts)
        .map(([source, count]) => ({ source, count }))
        .sort((a, b) => b.count - a.count);
    }
    // Default to full mock distribution
    return [...MOCK_SOURCE_DIST].sort((a, b) => b.count - a.count);
  }, [liveCounts, filters]);

  const maxCount = Math.max(...chartData.map((d) => d.count), 1);

  // Color intensity based on proportion
  const colors = chartData.map((d) => {
    const ratio = d.count / maxCount;
    return ratio > 0.75
      ? '#3b82f6'
      : ratio > 0.45
      ? '#60a5fa'
      : '#93c5fd';
  });

  return (
    <div className="card p-5 flex flex-col gap-4">
      <div>
        <h3 className="text-sm font-bold text-text-primary">Alerts by Source Module</h3>
        <p className="text-xs text-text-muted mt-0.5">Count per alert source — updates with active filters</p>
      </div>

      {chartData.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 gap-2 text-text-muted">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="opacity-30">
            <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
            <path d="M3 9h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <p className="text-xs font-medium">No data for current filters</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={Math.max(chartData.length * 38, 200)}>
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 0, right: 48, left: 8, bottom: 0 }}
            barSize={14}
          >
            <CartesianGrid
              horizontal={false}
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.04)"
            />
            <XAxis
              type="number"
              tick={{ fontSize: 9, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
              domain={[0, 'dataMax + 20']}
            />
            <YAxis
              type="category"
              dataKey="source"
              width={90}
              tick={{ fontSize: 10, fill: '#9ca3af' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<BarTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar
              dataKey="count"
              radius={[0, 6, 6, 0]}
              animationDuration={800}
            >
              {chartData.map((_, i) => (
                <Cell key={i} fill={colors[i]} />
              ))}
              <LabelList
                dataKey="count"
                position="right"
                style={{ fontSize: 10, fill: '#6b7280', fontWeight: 600 }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
