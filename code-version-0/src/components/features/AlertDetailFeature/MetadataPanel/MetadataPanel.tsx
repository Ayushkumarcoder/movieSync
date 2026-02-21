import { useState } from 'react';
import clsx from 'clsx';
import type { AlertDetail, TypeSpecificMeta } from '../../../../types/alert.types';
import { Severity, AlertStatus, AlertSource } from '../../../../types/enums';
import { Badge } from '../../../ui/Badge/Badge';

interface MetadataPanelProps {
  detail: AlertDetail;
}

// ── Source icons ────────────────────────────────────────────
const SOURCE_ICON: Record<string, React.ReactNode> = {
  [AlertSource.HARSH_BRAKING]: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  ),
  [AlertSource.SPEEDING]: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
      <path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  [AlertSource.FUEL_THEFT]: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M3 22V8a2 2 0 012-2h7a2 2 0 012 2v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M16 6h2a2 2 0 012 2v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <line x1="3" y1="22" x2="19" y2="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  [AlertSource.MAINTENANCE]: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  ),
  [AlertSource.GEOFENCE]: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
    </svg>
  ),
};

const SEV_COLOR: Record<Severity, string> = {
  [Severity.CRITICAL]: 'text-red-400',
  [Severity.WARNING]:  'text-amber-400',
  [Severity.INFO]:     'text-blue-400',
};

const STATUS_LABEL: Record<AlertStatus, string> = {
  [AlertStatus.ESCALATED]:   'ESCALATED',
  [AlertStatus.IN_REVIEW]:   'IN REVIEW',
  [AlertStatus.PENDING]:     'PENDING',
  [AlertStatus.OPEN]:        'OPEN',
  [AlertStatus.AUTO_CLOSED]: 'AUTO-CLOSED',
  [AlertStatus.RESOLVED]:    'RESOLVED',
};

/** One row in the metadata grid */
function MetaRow({ label, value, highlight }: { label: string; value: React.ReactNode; highlight?: string }) {
  return (
    <div className="flex items-start justify-between gap-3 py-2 border-b border-bg-border last:border-0">
      <span className="text-xs text-text-muted flex-shrink-0 w-28">{label}</span>
      <span className={clsx('text-xs font-semibold text-right', highlight ?? 'text-text-primary')}>
        {value}
      </span>
    </div>
  );
}

/** Type-specific metadata section */
function TypeMetadataSection({ meta }: { meta: TypeSpecificMeta }) {
  if (meta.kind === 'harsh_braking') {
    return (
      <>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {[
            { label: 'G-Force',        value: `${meta.gForce} G`,              color: 'text-red-400' },
            { label: 'Duration',       value: `${meta.durationSeconds} s`,      color: 'text-amber-400' },
            { label: 'Initial Speed',  value: `${meta.initialSpeed} km/h`,      color: undefined },
            { label: 'Final Speed',    value: `${meta.finalSpeed} km/h`,        color: 'text-emerald-400' },
          ].map((item) => (
            <div key={item.label} className="rounded-lg bg-bg-base border border-bg-border p-2.5">
              <p className="text-2xs text-text-muted uppercase tracking-wider mb-0.5">{item.label}</p>
              <p className={clsx('text-sm font-bold', item.color ?? 'text-text-primary')}>{item.value}</p>
            </div>
          ))}
        </div>
      </>
    );
  }
  if (meta.kind === 'speeding') {
    return (
      <div className="grid grid-cols-2 gap-2 mt-2">
        {[
          { label: 'Recorded Speed',  value: `${meta.currentSpeed} km/h`,  color: 'text-red-400' },
          { label: 'Speed Limit',     value: `${meta.speedLimit} km/h`,    color: 'text-emerald-400' },
          { label: 'Duration',        value: `${meta.durationSeconds} s`,   color: undefined },
          { label: 'Location',        value: meta.location,                 color: undefined },
        ].map((item) => (
          <div key={item.label} className="rounded-lg bg-bg-base border border-bg-border p-2.5">
            <p className="text-2xs text-text-muted uppercase tracking-wider mb-0.5">{item.label}</p>
            <p className={clsx('text-xs font-bold break-all', item.color ?? 'text-text-primary')}>{item.value}</p>
          </div>
        ))}
      </div>
    );
  }
  if (meta.kind === 'maintenance') {
    return (
      <div className="flex flex-col gap-1.5 mt-2">
        <MetaRow label="Document" value={meta.documentName} />
        <MetaRow label="Expiry Date" value={meta.expiryDate} highlight="text-amber-400" />
        <MetaRow label="Days Overdue" value={`${meta.daysOverdue} days`} highlight="text-red-400" />
      </div>
    );
  }
  if (meta.kind === 'fuel_theft') {
    return (
      <div className="flex flex-col gap-1.5 mt-2">
        <MetaRow label="Fuel Lost" value={meta.fuelLost} highlight="text-red-400" />
        <MetaRow label="Location" value={meta.location} />
        <MetaRow label="Sensor ID" value={meta.sensorId} />
      </div>
    );
  }
  // generic
  return (
    <div className="flex flex-col gap-1.5 mt-2">
      {Object.entries(meta).filter(([k]) => k !== 'kind').map(([key, val]) => (
        <MetaRow key={key} label={key} value={String(val ?? '—')} />
      ))}
    </div>
  );
}

/** Left panel: alert metadata */
export function MetadataPanel({ detail }: MetadataPanelProps) {
  const [isCopied, setIsCopied] = useState(false);

  function copyId() {
    navigator.clipboard.writeText(detail.id).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }).catch(() => undefined);
  }

  const icon = SOURCE_ICON[detail.eventType] ?? SOURCE_ICON[AlertSource.GEOFENCE];

  return (
    <div className="flex flex-col gap-4">
      {/* Alert ID header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-2xs text-text-muted uppercase tracking-wider mb-1">Alert ID</p>
          <div className="flex items-center gap-2">
            <span className="font-mono text-base font-bold text-text-primary">{detail.id}</span>
            <button
              onClick={copyId}
              title="Copy ID"
              className="text-text-muted hover:text-blue-400 transition-colors p-1 rounded hover:bg-bg-hover relative flex items-center justify-center w-6 h-6"
              aria-label="Copy alert ID"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                {isCopied ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-emerald-400 animate-in zoom-in duration-200">
                    <polyline points="20 6 9 17 4 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="transition-opacity">
                    <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                )}
              </div>
            </button>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <Badge variant={detail.severity}>{detail.severity.toUpperCase()}</Badge>
          <Badge variant={detail.status} dot>{STATUS_LABEL[detail.status]}</Badge>
        </div>
      </div>

      {/* Source info */}
      <div className="rounded-lg bg-bg-base border border-bg-border p-3 flex items-center gap-3">
        <div className={clsx('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0', SEV_COLOR[detail.severity], 'bg-current/10')}>
          <span className={SEV_COLOR[detail.severity]}>{icon}</span>
        </div>
        <div>
          <p className="text-sm font-semibold text-text-primary">{detail.eventType}</p>
          {detail.confidenceScore !== undefined && (
            <p className="text-2xs text-text-muted">Confidence: <span className="text-emerald-400 font-semibold">{detail.confidenceScore}%</span></p>
          )}
        </div>
      </div>

      {/* Driver & Vehicle */}
      <div className="rounded-lg bg-bg-base border border-bg-border p-3">
        <p className="text-2xs text-text-muted uppercase tracking-wider font-semibold mb-2">Driver & Vehicle</p>
        <MetaRow label="Driver" value={detail.driver} />
        <MetaRow label="Vehicle ID" value={detail.vehicleId} />
        {detail.location && <MetaRow label="Location" value={detail.location} />}
        <MetaRow label="Time" value={new Date(detail.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} />
      </div>

      {/* Rule metadata */}
      {detail.triggeredRule && (
        <div className="rounded-lg bg-bg-base border border-bg-border p-3">
          <p className="text-2xs text-text-muted uppercase tracking-wider font-semibold mb-2">Triggered Rule</p>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded">
              {detail.triggeredRule}
            </span>
          </div>
        </div>
      )}

      {/* Type-specific metadata */}
      <div className="rounded-lg bg-bg-base border border-bg-border p-3">
        <p className="text-2xs text-text-muted uppercase tracking-wider font-semibold mb-1">Event Details</p>
        <TypeMetadataSection meta={detail.typeSpecificMeta} />
      </div>

      {/* Notes */}
      {detail.notes && (
        <div className="rounded-lg bg-amber-500/5 border border-amber-500/20 p-3">
          <p className="text-2xs text-amber-400 uppercase tracking-wider font-semibold mb-1">Notes</p>
          <p className="text-xs text-text-secondary leading-relaxed">{detail.notes}</p>
        </div>
      )}
    </div>
  );
}
