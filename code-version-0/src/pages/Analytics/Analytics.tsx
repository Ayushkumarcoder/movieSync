import { useMemo } from 'react';
import clsx from 'clsx';
import { TrendChart } from '@features/Analytics/TrendChart/TrendChart';
import { SeverityDonut } from '@features/Analytics/SeverityDonut/SeverityDonut';
import { SourceBarChart } from '@features/Analytics/SourceBarChart/SourceBarChart';
import { useAlertStore } from '../../store/alertStore';
import { AlertStatus, Severity } from '../../types/enums';

interface SummaryKPI {
  label: string;
  value: number;
  color: string;
  bgColor: string;
  icon: React.ReactNode;
}

function KPIBadge({ kpi }: { kpi: SummaryKPI }) {
  return (
    <div className={clsx('card p-4 flex items-center gap-3', 'hover:scale-[1.02] transition-transform')}>
      <div className={clsx('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0', kpi.bgColor)}>
        <span className={kpi.color}>{kpi.icon}</span>
      </div>
      <div>
        <p className="text-2xs text-text-muted uppercase tracking-wider">{kpi.label}</p>
        <p className="text-xl font-bold text-text-primary tabular-nums">{kpi.value.toLocaleString()}</p>
      </div>
    </div>
  );
}

/**
 * Analytics page — trend chart + severity donut + source bar chart.
 * All distribution charts derive live counts from alertStore filters.
 */
export function AnalyticsPage() {
  const { alerts, filters } = useAlertStore();

  const kpis = useMemo<SummaryKPI[]>(() => {
    const total     = alerts.length;
    const critical  = alerts.filter((a) => a.severity === Severity.CRITICAL).length;
    const escalated = alerts.filter((a) => a.status === AlertStatus.ESCALATED).length;
    const resolved  = alerts.filter((a) => a.status === AlertStatus.RESOLVED).length;

    return [
      {
        label:   'Total Alerts',
        value:   total,
        color:   'text-blue-400',
        bgColor: 'bg-blue-500/15',
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="2"/>
            <line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        ),
      },
      {
        label:   'Critical',
        value:   critical,
        color:   'text-red-400',
        bgColor: 'bg-red-500/15',
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" fill="currentColor" opacity="0.2"/>
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="2"/>
            <line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        ),
      },
      {
        label:   'Escalated',
        value:   escalated,
        color:   'text-amber-400',
        bgColor: 'bg-amber-500/15',
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <polyline points="23,6 13.5,15.5 8.5,10.5 1,18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="17,6 23,6 23,12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      {
        label:   'Resolved',
        value:   resolved,
        color:   'text-emerald-400',
        bgColor: 'bg-emerald-500/15',
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <polyline points="20,6 9,17 4,12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
    ];
  }, [alerts]);

  const isFiltered = filters.severity !== 'all' || filters.status !== 'all';

  return (
    <div className="flex flex-col gap-5 p-5 animate-fade-in">
      {/* Page header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg font-bold text-text-primary">Analytics</h1>
          <p className="text-xs text-text-muted mt-0.5">
            Fleet alert trends and distribution insights
          </p>
        </div>

        {/* Filter indicator */}
        {isFiltered && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-xs text-blue-400 font-semibold">Dashboard filters active — distribution charts reflect current selection</span>
          </div>
        )}
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {kpis.map((kpi) => <KPIBadge key={kpi.label} kpi={kpi} />)}
      </div>

      {/* Trend chart — full width */}
      <TrendChart />

      {/* Distribution charts — 2-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <SeverityDonut />
        <SourceBarChart />
      </div>
    </div>
  );
}
