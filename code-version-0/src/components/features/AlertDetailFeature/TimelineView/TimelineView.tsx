import clsx from 'clsx';
import type { TimelineEvent } from '../../../../types/alert.types';
import { AlertStatus } from '../../../../types/enums';

interface TimelineViewProps {
  events: TimelineEvent[];
}

const STATE_CONFIG: Record<AlertStatus, { label: string; dot: string; line: string; badge: string; text: string }> = {
  [AlertStatus.OPEN]:        { label: 'OPEN',        dot: 'bg-blue-500 ring-blue-500/30',    line: 'bg-blue-500/30',    badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',    text: 'text-blue-400' },
  [AlertStatus.ESCALATED]:   { label: 'ESCALATED',   dot: 'bg-red-500 ring-red-500/30 alert-pulse',     line: 'bg-red-500/30',     badge: 'bg-red-500/10 text-red-400 border-red-500/20',       text: 'text-red-400' },
  [AlertStatus.IN_REVIEW]:   { label: 'IN REVIEW',   dot: 'bg-amber-500 ring-amber-500/30', line: 'bg-amber-500/30',   badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',  text: 'text-amber-400' },
  [AlertStatus.PENDING]:     { label: 'PENDING',     dot: 'bg-blue-400 ring-blue-400/30',   line: 'bg-blue-400/30',   badge: 'bg-blue-400/10 text-blue-300 border-blue-400/20',     text: 'text-blue-300' },
  [AlertStatus.AUTO_CLOSED]: { label: 'AUTO-CLOSED', dot: 'bg-gray-500 ring-gray-500/30',  line: 'bg-gray-500/30',   badge: 'bg-gray-500/10 text-gray-400 border-gray-500/20',    text: 'text-gray-400' },
  [AlertStatus.RESOLVED]:    { label: 'RESOLVED',    dot: 'bg-emerald-500 ring-emerald-500/30', line: 'bg-emerald-500/30', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', text: 'text-emerald-400' },
};

/**
 * Vertical lifecycle timeline showing all recorded state transitions.
 */
export function TimelineView({ events }: TimelineViewProps) {
  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-3 text-text-muted">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="opacity-30">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <p className="text-sm font-medium">No timeline events yet</p>
        <p className="text-xs text-center max-w-[200px]">Timeline events will appear here as the alert progresses through states.</p>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col">
      {events.map((event, idx) => {
        const cfg = STATE_CONFIG[event.state] ?? STATE_CONFIG[AlertStatus.OPEN];
        const isLast = idx === events.length - 1;

        return (
          <div key={`${event.state}-${idx}`} className="flex gap-4">
            {/* Left column — dot + connecting line */}
            <div className="flex flex-col items-center">
              <div className={clsx(
                'w-3 h-3 rounded-full ring-4 flex-shrink-0 mt-1',
                cfg.dot
              )} />
              {!isLast && (
                <div className={clsx('w-0.5 flex-1 min-h-[32px] mt-1 mb-0', cfg.line)} />
              )}
            </div>

            {/* Right column — event card */}
            <div className={clsx('flex-1 pb-6', isLast && 'pb-2')}>
              {/* Header */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center flex-wrap gap-2">
                  <span className={clsx('text-xs font-bold uppercase tracking-wider', cfg.text)}>
                    {cfg.label}
                  </span>
                  <span className={clsx(
                    'text-2xs font-semibold px-1.5 py-0.5 rounded border uppercase tracking-wider',
                    event.isAutomatic
                      ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  )}>
                    {event.isAutomatic ? 'AUTO' : 'MANUAL'}
                  </span>
                  {event.actor && (
                    <span className="text-2xs text-text-muted">by <span className="text-text-secondary font-medium">{event.actor}</span></span>
                  )}
                </div>
                <span className="text-2xs font-mono text-text-muted flex-shrink-0">
                  {new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              {/* Card body */}
              <div className="rounded-lg bg-bg-base border border-bg-border p-3">
                <p className="text-xs text-text-secondary leading-relaxed">{event.description}</p>
                {event.extra && (
                  <div className="mt-2 pt-2 border-t border-bg-border">
                    <span className="text-2xs font-mono text-text-muted bg-bg-surface px-2 py-1 rounded">
                      {event.extra}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
