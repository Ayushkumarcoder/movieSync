import { KPICard } from '@features/dashboard/KPICards/KPICard';
import { SeverityBar } from '@features/dashboard/SeverityBar/SeverityBar';
import { AlertTable } from '@features/dashboard/AlertTable/AlertTable';
import { TopOffenders } from '@features/dashboard/TopOffenders/TopOffenders';
import { AutoClosedPanel } from '@features/dashboard/AutoClosedPanel/AutoClosedPanel';
import { MOCK_KPI } from '@services/api/mock/data';

// KPI card config: icon + accent color per card
const KPI_CONFIG = [
  {
    color: 'blue' as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="2"/>
        <line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    color: 'red' as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" fill="currentColor" opacity="0.2"/>
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="2"/>
        <line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    color: 'green' as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <polyline points="20,6 9,17 4,12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    color: 'amber' as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
        <line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <line x1="12" y1="16" x2="12.01" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
];

/**
 * Command Center Dashboard page — the primary landing screen.
 * Matches the reference design with 4-column KPI grid, severity bar,
 * split alert table + right panel, and Global Asset View widget.
 */
export function DashboardPage() {
  return (
    <div className="flex flex-col gap-4 p-4 animate-fade-in">
      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {MOCK_KPI.map((metric, i) => (
          <KPICard
            key={metric.label}
            metric={metric}
            accentColor={KPI_CONFIG[i].color}
            icon={KPI_CONFIG[i].icon}
          />
        ))}
      </div>

      {/* Severity Distribution Bar */}
      <SeverityBar />

      {/* Main content: Alert Table (left) + Right column */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-4">
        {/* Alert Table */}
        <AlertTable />

        {/* Right column */}
        <div className="flex flex-col gap-4">
          <TopOffenders />
          <AutoClosedPanel />

          {/* Global Asset View Widget */}
          <div className="card p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-emerald-400">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  <path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <p className="text-2xs text-text-muted uppercase tracking-wider font-semibold">Global Asset View</p>
                <p className="text-sm font-bold text-text-primary">482 Units Active</p>
              </div>
            </div>
            <button className="text-text-muted hover:text-blue-400 transition-colors p-1.5 rounded hover:bg-bg-hover">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="15,3 21,3 21,9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="10" y1="14" x2="21" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
