import { NavLink, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { useAlertStore } from '../../../store/alertStore';
import { AlertStatus } from '../../../types/enums';

interface NavItem {
  label: string;
  path: string;
  badge?: boolean;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Overview',
    path: '/app',
    badge: true,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
        <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
        <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
        <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    label: 'Incident Feed',
    path: '/app/incidents',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="2"/>
        <line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: 'Fleet Health',
    path: '/app/fleet',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: 'Analytics',
    path: '/app/analytics',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M3 3v18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M7 16l4-4 4 4 4-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: 'Rule Config',
    path: '/app/rules',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  }
];

/** Top navigation bar matching the reference design */
export function Header() {
  const location = useLocation();
  const alerts = useAlertStore((s) => s.alerts);
  const openAlertsCount = alerts.filter((a) => a.status !== AlertStatus.RESOLVED).length;

  return (
    <header className="sticky top-0 z-50 flex items-center h-12 px-4 border-b border-bg-border bg-bg-surface">
      {/* Brand */}
      <div className="flex items-center gap-2 mr-6">
        <div className="flex items-center justify-center w-7 h-7 rounded bg-blue-600">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span className="text-sm font-bold tracking-wide text-white">COMMAND CENTER</span>
      </div>

      {/* Nav links (hidden on mobile, uses BottomNav instead) */}
      <nav className="hidden md:flex items-center gap-1 flex-1 overflow-x-auto no-scrollbar">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/app'}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium transition-colors',
                isActive
                  ? 'text-blue-400 bg-blue-500/10'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
              )
            }
          >
            {item.label}
            {item.badge && openAlertsCount > 0 && (
              <span className="ml-0.5 bg-red-500 text-white text-2xs font-bold px-1.5 py-0.5 rounded-full">
                {openAlertsCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>
      
      {/* Spacer for mobile when nav links are hidden */}
      <div className="md:hidden flex-1" />

      {/* Right side: search + icons */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-bg-card border border-bg-border text-text-muted cursor-pointer hover:bg-bg-hover transition-colors">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
            <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span className="hidden lg:inline text-xs text-text-muted">Search incidents, assets...</span>
        </div>

        {/* Live dot + notifications */}
        <div className="flex items-center gap-1.5">
          <div className="live-dot" title="Live connection active" />
        </div>

        {/* Notification bell */}
        <button className="relative p-1.5 rounded hover:bg-bg-hover transition-colors text-text-secondary hover:text-text-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
        </button>

        {/* Avatar */}
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-xs font-bold text-white">
          JD
        </div>
      </div>
    </header>
  );
}
