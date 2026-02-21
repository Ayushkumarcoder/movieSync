import { useEffect, useCallback, useState } from 'react';
import clsx from 'clsx';
import { useAlertStore } from '../../../../store/alertStore';
import { useUIStore } from '../../../../store/uiStore';
import { MOCK_ALERT_DETAILS } from '../../../../services/api/mock/data';
import { MetadataPanel } from '../MetadataPanel/MetadataPanel';
import { TimelineView } from '../TimelineView/TimelineView';
import { ResolutionPanel } from '../ResolutionPanel/ResolutionPanel';
import { AlertStatus } from '../../../../types/enums';

/** Skeleton row for loading state */
function SkeletonBlock({ className }: { className?: string }) {
  return <div className={clsx('bg-bg-hover rounded animate-pulse', className)} />;
}

function LoadingSkeleton() {
  return (
    <div className="flex flex-col gap-4 p-6">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-2">
          <SkeletonBlock className="h-3 w-16" />
          <SkeletonBlock className="h-6 w-28" />
        </div>
        <div className="flex flex-col gap-2 items-end">
          <SkeletonBlock className="h-5 w-16 rounded-full" />
          <SkeletonBlock className="h-5 w-20 rounded-full" />
        </div>
      </div>
      <SkeletonBlock className="h-16 w-full rounded-lg" />
      <SkeletonBlock className="h-24 w-full rounded-lg" />
      <SkeletonBlock className="h-20 w-full rounded-lg" />
    </div>
  );
}

/**
 * Alert Detail Modal — full-screen overlay with two-column layout.
 * Controlled by alertStore.selectedAlertId.
 */
export function AlertDetailModal() {
  const { selectedAlertId, selectAlert, resolveAlert, alerts } = useAlertStore();
  const { addToast } = useUIStore();
  const [isCopied, setIsCopied] = useState(false);

  const isOpen = selectedAlertId !== null;
  const detail = selectedAlertId ? MOCK_ALERT_DETAILS[selectedAlertId] : null;

  // For alerts with no detail record, build a minimal one from MOCK_ALERTS
  const liveAlert = selectedAlertId ? alerts.find((a) => a.id === selectedAlertId) : null;

  const close = useCallback(() => selectAlert(null), [selectAlert]);

  // ESC to close
  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, close]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  function handleResolve(alertId: string) {
    resolveAlert(alertId);
    addToast({ type: 'success', message: `Alert ${alertId} marked as resolved.` });
    close();
  }

  // Use live status from store (so resolve updates are reflected)
  const currentStatus = liveAlert?.status ?? detail?.status ?? AlertStatus.OPEN;

  // Build a displayable detail object (fallback for alerts without full detail)
  const displayDetail = detail
    ? { ...detail, status: currentStatus }
    : liveAlert
    ? {
        ...liveAlert,
        alertSource: liveAlert.eventType as never,
        timeline: [],
        typeSpecificMeta: { kind: 'generic' as const },
      }
    : null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={clsx(
          'fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-200',
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        onClick={close}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Alert detail"
        className={clsx(
          'fixed inset-y-0 right-0 z-50 w-full max-w-4xl flex flex-col',
          'bg-bg-surface border-l border-bg-border shadow-2xl',
          'transition-transform duration-300 ease-out',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* ── Header ── */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-bg-border flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            <h2 className="text-base font-bold text-text-primary">Alert Detail</h2>
            {selectedAlertId && (
              <button
                onClick={() => {
                  navigator.clipboard.writeText(selectedAlertId);
                  setIsCopied(true);
                  setTimeout(() => setIsCopied(false), 2000);
                }}
                className="group flex items-center gap-1.5 font-mono text-xs bg-bg-hover text-text-muted px-2 py-0.5 rounded hover:bg-bg-border/50 hover:text-text-primary transition-colors cursor-pointer"
                title="Copy Alert ID"
              >
                {selectedAlertId}
                <div className="w-3 h-3 flex items-center justify-center">
                  {isCopied ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-emerald-400 animate-in zoom-in duration-200">
                      <polyline points="20 6 9 17 4 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
              </button>
            )}
          </div>
          <button
            onClick={close}
            aria-label="Close modal"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-hover transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* ── Body (scrollable) ── */}
        <div className="flex-1 overflow-y-auto min-h-0">
          {!displayDetail ? (
            <LoadingSkeleton />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-0 h-full">
              {/* Left — Metadata */}
              <div className="p-5 lg:border-r border-b lg:border-b-0 border-bg-border overflow-y-auto">
                <p className="text-2xs text-text-muted uppercase tracking-wider font-semibold mb-4">Metadata</p>
                <MetadataPanel detail={displayDetail} />
              </div>

              {/* Right — Timeline */}
              <div className="p-5 overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-2xs text-text-muted uppercase tracking-wider font-semibold">Lifecycle Timeline</p>
                  <div className="flex items-center gap-1.5">
                    <span className="live-dot" />
                    <span className="text-2xs text-text-muted">Auto-Refresh Active</span>
                  </div>
                </div>
                <TimelineView events={displayDetail.timeline ?? []} />
              </div>
            </div>
          )}
        </div>

        {/* ── Footer — Resolution ── */}
        {displayDetail && (
          <div className="flex-shrink-0">
            <ResolutionPanel
              alertId={selectedAlertId!}
              currentStatus={currentStatus}
              onResolve={handleResolve}
            />
          </div>
        )}
      </div>
    </>
  );
}
