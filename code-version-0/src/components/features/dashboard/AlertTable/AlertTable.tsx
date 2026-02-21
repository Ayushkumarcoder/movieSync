import { useState, useMemo } from 'react';
import clsx from 'clsx';
import { useAlertStore } from '../../../../store/alertStore';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { Severity, AlertStatus } from '../../../../types/enums';


// AlertTable is the core operational table of the dashboard. It displays alerts with support for filtering, sorting, searching, pagination, and inline actions.

// The component integrates with a centralized alert store for state management and uses memoization to optimize expensive operations like filtering and sorting.

// I designed it to be scalable, modular, and performance-aware.

type SortKey = 'id' | 'severity' | 'eventType' | 'time' | 'status';
type SortDir = 'asc' | 'desc';

// Severity sorting is based on business priority rather than lexical order,
//  so I created a mapping object to control ordering explicitly

const SEV_ORDER = { [Severity.CRITICAL]: 0, [Severity.WARNING]: 1, [Severity.INFO]: 2 };

const SEV_ICON: Record<Severity, string> = {
  [Severity.CRITICAL]: '🔴',
  [Severity.WARNING]:  '⚠️',
  [Severity.INFO]:     'ℹ️',
};

const STATUS_LABEL: Record<AlertStatus, string> = {
  [AlertStatus.ESCALATED]:   'ESCALATED',
  [AlertStatus.IN_REVIEW]:   'IN REVIEW',
  [AlertStatus.PENDING]:     'PENDING',
  [AlertStatus.OPEN]:        'OPEN',
  [AlertStatus.AUTO_CLOSED]: 'AUTO-CLOSED',
  [AlertStatus.RESOLVED]:    'RESOLVED',
};

const FILTER_TABS = [
  { label: 'All Alerts', value: 'all' },
  { label: 'Critical',   value: Severity.CRITICAL },
  { label: 'In Review',  value: AlertStatus.IN_REVIEW },
] as const;

/**
 * Main alert data table with sorting, filter tabs, search, and pagination.
 */
export function AlertTable() {
  const { alerts, filters, setFilter, resolveAlert, selectAlert } = useAlertStore();
  const [sortKey, setSortKey] = useState<SortKey>('time');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [activeTab, setActiveTab] = useState<string>('all');


  // Since filtering and sorting can be expensive operations,
  //  I wrapped the computation inside useMemo to avoid unnecessary recalculations and improve performance for larger datasets.


  const filtered = useMemo(() => {
    let list = [...alerts];

    // Tab filter
    if (activeTab !== 'all') {
      list = list.filter(
        (a) => a.severity === activeTab || a.status === activeTab
      );
    }

    // Text search
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (a) =>
          a.id.toLowerCase().includes(q) ||
          a.driver.toLowerCase().includes(q) ||
          a.asset.toLowerCase().includes(q) ||
          a.eventType.toLowerCase().includes(q)
      );
    }

    // Sort
    list.sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case 'severity': cmp = SEV_ORDER[a.severity] - SEV_ORDER[b.severity]; break;
        case 'time':     cmp = new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(); break;
        default:         cmp = (a[sortKey] ?? '').localeCompare(b[sortKey] ?? ''); break;
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return list;
  }, [alerts, activeTab, filters.search, sortKey, sortDir]);

//   Pagination happens AFTER filtering and sorting.

// Correct order:

// Filter

// Search

// Sort

// Paginate

// If you paginate first → then filter → wrong results.

  const paginated = filtered.slice(
    (filters.page - 1) * filters.pageSize,
    filters.page * filters.pageSize
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / filters.pageSize));

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('asc'); }
  }

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <span className="text-text-muted">⇅</span>;
    return <span className="text-blue-400">{sortDir === 'asc' ? '↑' : '↓'}</span>;
  }

  return (
    <div className="card flex flex-col overflow-hidden">
      {/* Table toolbar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-bg-border gap-3 flex-wrap">
        {/* Tabs */}
        <div className="flex items-center gap-1">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => { setActiveTab(tab.value); setFilter('page', 1); }}
              className={clsx(
                'px-3 py-1.5 rounded text-xs font-semibold transition-colors',
                activeTab === tab.value
                  ? 'bg-blue-600 text-white'
                  : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search + Actions */}
        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-bg-border bg-bg-base text-text-muted flex-1 sm:flex-none min-w-[140px]">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
              <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              className="bg-transparent text-xs text-text-primary outline-none w-36 placeholder-text-muted"
              placeholder="Search alerts..."
              value={filters.search}
              onChange={(e) => setFilter('search', e.target.value)}
            />
          </div>
          <Button variant="ghost" size="sm" icon={
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><polyline points="7,10 12,15 17,10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          }>Export</Button>
          <Button variant="outline" size="sm" className="whitespace-nowrap" icon={
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><polyline points="9,11 12,14 22,4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          }>Bulk Resolve</Button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto overflow-y-hidden flex-1 relative custom-scrollbar">
        <table className="w-full min-w-[700px] text-left border-collapse">
          <thead>
            <tr className="border-b border-bg-border text-2xs font-semibold text-text-muted uppercase tracking-wider">
              <th className="pl-4 pr-2 py-2.5 text-left w-8">
                <input type="checkbox" className="rounded border-bg-border accent-blue-500" />
              </th>
              {([
                { key: 'severity' as SortKey, label: 'Severity' },
                { key: 'eventType' as SortKey, label: 'Event Type' },
                { key: 'time' as SortKey, label: 'Asset / Driver' },
                { key: 'time' as SortKey, label: 'Time' },
                { key: 'status' as SortKey, label: 'Status' },
              ]).map(({ key, label }) => (
                <th
                  key={label}
                  className="px-3 py-2.5 text-left cursor-pointer hover:text-text-primary transition-colors select-none"
                  onClick={() => toggleSort(key)}
                >
                  <span className="flex items-center gap-1">{label} <SortIcon col={key} /></span>
                </th>
              ))}
              <th className="px-3 py-2.5 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-bg-border">
            {paginated.map((alert) => (
              <tr
                key={alert.id}
                className="hover:bg-bg-hover transition-colors cursor-pointer group"
                onClick={() => selectAlert(alert.id)}
              >
                <td className="pl-4 pr-2 py-3">
                  <input type="checkbox" className="rounded border-bg-border accent-blue-500" onClick={(e) => e.stopPropagation()} />
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-base leading-none">{SEV_ICON[alert.severity]}</span>
                    <span className={clsx(
                      'text-xs font-bold uppercase tracking-widest',
                      alert.severity === Severity.CRITICAL && 'text-red-400',
                      alert.severity === Severity.WARNING  && 'text-amber-400',
                      alert.severity === Severity.INFO     && 'text-blue-400',
                    )}>
                      {alert.severity}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-3 text-xs text-text-secondary">{alert.eventType}</td>
                <td className="px-3 py-3">
                  <p className="text-sm font-medium text-text-primary">{alert.asset}</p>
                  <p className="text-xs text-text-muted">{alert.driver}</p>
                </td>
                <td className="px-3 py-3 text-xs text-text-muted">{alert.time}</td>
                <td className="px-3 py-3">
                  <Badge variant={alert.status} dot>
                    {STATUS_LABEL[alert.status]}
                  </Badge>
                </td>
                <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="sm" onClick={() => selectAlert(alert.id)}>View</Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-emerald-400 hover:text-emerald-300"
                      onClick={() => resolveAlert(alert.id)}
                    >
                      Resolve
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination footer */}
      <div className="flex items-center justify-between px-4 py-2.5 border-t border-bg-border text-xs text-text-muted">
        <span>Showing 1-{paginated.length} of {filtered.length.toLocaleString()} results</span>
        <div className="flex items-center gap-1">
          <button
            className="w-7 h-7 flex items-center justify-center rounded hover:bg-bg-hover disabled:opacity-40"
            onClick={() => setFilter('page', filters.page - 1)}
            disabled={filters.page <= 1}
          >‹</button>
          {Array.from({ length: Math.min(3, totalPages) }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              className={clsx(
                'w-7 h-7 flex items-center justify-center rounded text-xs font-semibold transition-colors',
                filters.page === p ? 'bg-blue-600 text-white' : 'hover:bg-bg-hover'
              )}
              onClick={() => setFilter('page', p)}
            >{p}</button>
          ))}
          <button
            className="w-7 h-7 flex items-center justify-center rounded hover:bg-bg-hover disabled:opacity-40"
            onClick={() => setFilter('page', filters.page + 1)}
            disabled={filters.page >= totalPages}
          >›</button>
        </div>
      </div>
    </div>
  );
}
