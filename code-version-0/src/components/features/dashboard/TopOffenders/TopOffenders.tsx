import { MOCK_OFFENDERS } from '../../../../services/api/mock/data';
import clsx from 'clsx';

/** Top Alert Offenders leaderboard panel matching reference right column */
export function TopOffenders() {
  return (
    <div className="card p-4 flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-blue-400">
          <rect x="2" y="10" width="4" height="13" rx="1" fill="currentColor"/>
          <rect x="9" y="6" width="4" height="17" rx="1" fill="currentColor"/>
          <rect x="16" y="2" width="4" height="21" rx="1" fill="currentColor"/>
        </svg>
        <span className="text-sm font-semibold text-text-primary">Top Alert Offenders</span>
      </div>

      <div className="flex flex-col gap-4">
        {MOCK_OFFENDERS.map((o) => {
          const critPct = Math.round((o.critical / o.totalAlerts) * 100);
          const warnPct = Math.round((o.warning / o.totalAlerts) * 100);
          const infoPct = 100 - critPct - warnPct;

          const rankColors = ['text-red-400', 'text-amber-400', 'text-blue-400', 'text-text-muted'];
          const alertCountColor = o.rank === 1 ? 'text-red-400' : o.rank === 2 ? 'text-amber-400' : 'text-blue-400';

          return (
            <div key={o.vehicleId} className="group cursor-pointer hover:bg-bg-hover -mx-2 sm:-mx-4 px-2 sm:px-4 py-1.5 rounded transition-colors">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className={clsx('text-xs font-bold w-4', rankColors[o.rank - 1])}>{o.rank}.</span>
                  <div>
                    <span className="text-sm font-semibold text-text-primary">{o.name}</span>
                    <span className="text-xs text-text-muted ml-2">ID: {o.vehicleId}</span>
                  </div>
                </div>
                <span className={clsx('text-2xs sm:text-xs font-bold leading-none', alertCountColor)}>
                  {o.totalAlerts} Alerts
                </span>
              </div>

              {/* Stacked mini bar */}
              <div className="flex h-1.5 rounded-full overflow-hidden w-full">
                <div className="bg-red-500"   style={{ width: `${critPct}%` }} />
                <div className="bg-amber-500" style={{ width: `${warnPct}%` }} />
                <div className="bg-blue-500"  style={{ width: `${infoPct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
