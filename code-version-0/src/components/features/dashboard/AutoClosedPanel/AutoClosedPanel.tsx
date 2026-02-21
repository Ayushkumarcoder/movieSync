import { useState, useMemo } from 'react';
import clsx from 'clsx';
import { MOCK_AUTO_CLOSED } from '../../../../services/api/mock/data';
import { useAlertStore } from '../../../../store/alertStore';
import { Severity } from '../../../../types/enums';

type FilterRange = '24h' | '7d';

const RANGE_MS: Record<FilterRange, number> = {
  '24h': 24 * 3_600_000,
  '7d':  7 * 24 * 3_600_000,
};

const SEV_DOT: Record<Severity, string> = {
  [Severity.CRITICAL]: 'bg-red-500',
  [Severity.WARNING]:  'bg-amber-500',
  [Severity.INFO]:     'bg-blue-500',
};

/** Auto-Closed Logs panel with 24h / 7d filter tabs, CSV export, and click-to-detail */
export function AutoClosedPanel() {
  const [collapsed, setCollapsed] = useState(false);
  const [range, setRange] = useState<FilterRange>('24h');
  const { selectAlert } = useAlertStore();

  const now = Date.now();

  const filtered = useMemo(
    () => MOCK_AUTO_CLOSED.filter((l) => now - l.closedAtTs <= RANGE_MS[range]),
    [range, now]
  );

  function exportCSV() {
    const header = 'ID,Label,Reason,Closed At,Severity\n';
    const rows = filtered.map(
      (l) => `${l.id},"${l.label}","${l.reason}",${l.closedAt},${l.severity}`
    ).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `auto-closed-${range}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="card p-4 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="text-emerald-400">
              <polyline points="20,6 9,17 4,12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-sm font-semibold text-text-primary">Auto-Closed Logs</span>
          <span className="text-2xs text-text-muted bg-bg-hover px-1.5 py-0.5 rounded-full font-medium">
            {filtered.length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={exportCSV}
            className="flex items-center gap-1 text-xs text-blue-400 font-semibold hover:text-blue-300 transition-colors"
            title="Export to CSV"
            aria-label="Export auto-closed logs to CSV"
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
              <path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="13,2 13,9 20,9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            CSV
          </button>
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="text-text-muted hover:text-text-primary transition-colors text-xs"
            aria-label={collapsed ? 'Expand panel' : 'Collapse panel'}
          >
            {collapsed ? '▼' : '▲'}
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      {!collapsed && (
        <div className="flex items-center gap-1">
          {(['24h', '7d'] as FilterRange[]).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={clsx(
                'px-2.5 py-1 rounded text-xs font-semibold transition-colors',
                range === r
                  ? 'bg-blue-600 text-white'
                  : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
              )}
            >
              Last {r === '24h' ? '24h' : '7 Days'}
            </button>
          ))}
        </div>
      )}

      {/* Log list */}
      {!collapsed && (
        <>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center py-6 gap-2 text-text-muted">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="opacity-30">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <p className="text-xs font-medium">No auto-closed alerts in this period</p>
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-bg-border">
              {filtered.map((log) => (
                <button
                  key={log.id}
                  onClick={() => log.alertId && selectAlert(log.alertId)}
                  className={clsx(
                    'flex items-center justify-between py-2.5 hover:bg-bg-hover -mx-2 sm:-mx-4 px-2 sm:px-4 transition-colors text-left w-full',
                    !log.alertId && 'cursor-default'
                  )}
                  aria-label={`View details for ${log.label}`}
                >
                  <div className="flex items-start gap-2 min-w-0">
                    <span className={clsx('w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5', SEV_DOT[log.severity])} />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate">{log.label}</p>
                      <p className="text-xs text-text-muted">
                        ✦ {log.reason}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0 ml-1 sm:ml-2">
                    <span className="text-[10px] sm:text-xs font-mono text-text-muted">{log.closedAt}</span>
                    {log.alertId && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="text-text-muted">
                        <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
