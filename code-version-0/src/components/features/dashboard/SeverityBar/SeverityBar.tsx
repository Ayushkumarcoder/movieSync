import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const SEGMENTS = [
  { label: 'Critical',    pct: 30, count: 385, color: '#EF4444', bg: 'bg-red-500/10',   text: 'text-red-400',   dot: 'bg-red-400' },
  { label: 'Warning',     pct: 45, count: 578, color: '#F59E0B', bg: 'bg-amber-500/10', text: 'text-amber-400', dot: 'bg-amber-400' },
  { label: 'Information', pct: 25, count: 321, color: '#3B82F6', bg: 'bg-blue-500/10',  text: 'text-blue-400',  dot: 'bg-blue-400' },
];

const total = SEGMENTS.reduce((s, seg) => s + seg.count, 0);



/**
 * Severity Distribution — Recharts donut ring + stat cards side-by-side.
 */
export function SeverityBar() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeSegment = activeIndex !== null ? SEGMENTS[activeIndex] : null;

  return (
    <div className="card p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-blue-400">
            <rect x="2"  y="10" width="4" height="13" rx="1" fill="currentColor" />
            <rect x="9"  y="6"  width="4" height="17" rx="1" fill="currentColor" />
            <rect x="16" y="2"  width="4" height="21" rx="1" fill="currentColor" />
          </svg>
          <span className="text-sm font-semibold text-text-primary">Alert Severity Distribution</span>
        </div>
        <div className="flex items-center gap-1.5 text-2xs text-text-muted">
          <span className="live-dot" />
          Live system load
        </div>
      </div>

      {/* Donut + stat cards */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* Donut Chart */}
        <div className="flex-shrink-0 w-[110px] h-[110px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={SEGMENTS}
                cx="50%"
                cy="50%"
                innerRadius={32}
                outerRadius={50}
                dataKey="pct"
                strokeWidth={0}
                paddingAngle={2}
                isAnimationActive={true}
                onMouseEnter={(_, index) => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {SEGMENTS.map((s, i) => (
                  <Cell 
                    key={s.label} 
                    fill={s.color} 
                    opacity={activeIndex !== null && activeIndex !== i ? 0.3 : 0.9} 
                    className="transition-opacity duration-300"
                    style={{ outline: 'none' }}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          {/* Center label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none animate-in fade-in duration-200">
            {activeSegment ? (
              <>
                <span className="text-sm font-bold leading-none tabular-nums" style={{ color: activeSegment.color }}>
                  {activeSegment.count.toLocaleString()}
                </span>
                <span className="text-[9px] text-text-muted mt-0.5 font-medium uppercase tracking-wider">
                  {activeSegment.label}
                </span>
              </>
            ) : (
              <>
                <span className="text-sm font-bold text-text-primary leading-none">{total.toLocaleString()}</span>
                <span className="text-[10px] text-text-muted mt-0.5">Total</span>
              </>
            )}
          </div>
        </div>

        {/* Stat cards for each severity */}
        <div className="flex-1 grid grid-cols-3 gap-2">
          {SEGMENTS.map((s) => (
            <div key={s.label} className={`rounded-lg p-2.5 ${s.bg} border border-white/5 flex flex-col gap-1`}>
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${s.dot} flex-shrink-0`} />
                <span className="text-2xs font-medium text-text-muted truncate">{s.label}</span>
              </div>
              <span className="text-lg font-bold leading-none tabular-nums" style={{ color: s.color }}>
                {s.count.toLocaleString()}
              </span>
              <span className="text-2xs text-text-muted">{s.pct}% of total</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
