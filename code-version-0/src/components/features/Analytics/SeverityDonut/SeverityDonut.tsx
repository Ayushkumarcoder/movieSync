import { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useAlertStore } from '../../../../store/alertStore';
import { Severity } from '../../../../types/enums';

const SEV_CONFIG = [
  { key: Severity.CRITICAL, label: 'Critical', color: '#ef4444' },
  { key: Severity.WARNING,  label: 'Warning',  color: '#f59e0b' },
  { key: Severity.INFO,     label: 'Info',     color: '#3b82f6' },
];


/** Center label rendered inside the donut hole */
function DonutCenter({ value, label, subtext }: { value: string | number; label: string; subtext?: string }) {
  return (
    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="animate-in fade-in duration-200">
      <tspan x="50%" dy={subtext ? "-8" : "-6"} fontSize="20" fontWeight="700" fill="#f1f5f9">{value}</tspan>
      <tspan x="50%" dy="20" fontSize="10" fill="#9ca3af">{label}</tspan>
      {subtext && <tspan x="50%" dy="14" fontSize="9" fill="#6b7280">{subtext}</tspan>}
    </text>
  );
}

/**
 * Severity Donut — derives live counts from alertStore so it reacts to
 * dashboard-level filters (severity / status).
 */
export function SeverityDonut() {
  const { alerts, filters } = useAlertStore();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // If a severity filter is active, respect it; otherwise show all
  const filtered = useMemo(() => {
    return alerts.filter((a) =>
      filters.status === 'all' ? true : a.status === filters.status
    );
  }, [alerts, filters.status]);

  const counts = useMemo(() => {
    return SEV_CONFIG.map((s) => ({
      ...s,
      value: filtered.filter((a) => a.severity === s.key).length,
    }));
  }, [filtered]);

  const total = counts.reduce((sum, c) => sum + c.value, 0);

  // Fallback: if all zero, show a muted ring
  const chartData = total === 0
    ? [{ name: 'No data', value: 1, color: '#374151', isFallback: true }]
    : counts.map((c) => ({ name: c.label, value: c.value, color: c.color, isFallback: false }));

  const activeSegment = activeIndex !== null && !chartData[activeIndex]?.isFallback ? chartData[activeIndex] : null;

  return (
    <div className="card p-5 flex flex-col gap-4">
      <div>
        <h3 className="text-sm font-bold text-text-primary">Severity Distribution</h3>
        <p className="text-xs text-text-muted mt-0.5">Updates with active dashboard filters</p>
      </div>

      <div className="flex flex-col items-center gap-4">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
              animationBegin={0}
              animationDuration={800}
              onMouseEnter={(_, index) => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {chartData.map((entry, i) => (
                <Cell 
                  key={i} 
                  fill={entry.color} 
                  className="transition-all duration-300"
                  style={{
                    filter: activeIndex !== null && activeIndex !== i ? 'opacity(0.3)' : 'opacity(1)',
                    outline: 'none',
                  }}
                />
              ))}
            </Pie>
            {activeSegment ? (
              <DonutCenter 
                value={activeSegment.value} 
                label={activeSegment.name.toUpperCase()} 
                subtext={`${Math.round((activeSegment.value / total) * 100)}% of total`}
              />
            ) : (
              <DonutCenter value={total} label="TOTAL ALERTS" />
            )}
          </PieChart>
        </ResponsiveContainer>

        {/* Legend / stat rows */}
        <div className="w-full flex flex-col gap-2">
          {counts.map((s) => {
            const pct = total > 0 ? Math.round((s.value / total) * 100) : 0;
            return (
              <div key={s.key} className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: s.color }} />
                <span className="text-xs text-text-muted flex-1">{s.label}</span>
                <span className="text-xs font-bold text-text-primary tabular-nums">{s.value}</span>
                <div className="w-16 h-1.5 bg-bg-hover rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${pct}%`, background: s.color }}
                  />
                </div>
                <span className="text-2xs text-text-muted w-8 text-right tabular-nums">{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
