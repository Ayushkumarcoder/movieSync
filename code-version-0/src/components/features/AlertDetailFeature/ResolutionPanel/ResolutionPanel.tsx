import { useState } from 'react';
import clsx from 'clsx';
import { AlertStatus } from '../../../../types/enums';
import { Button } from '../../../ui/Button/Button';

interface ResolutionPanelProps {
  alertId: string;
  currentStatus: AlertStatus;
  onResolve: (alertId: string, notes: string) => void;
}

/**
 * Resolution footer — shows confirm dialog with notes textarea.
 * Hidden once alert is already RESOLVED or AUTO_CLOSED.
 */
export function ResolutionPanel({ alertId, currentStatus, onResolve }: ResolutionPanelProps) {
  const [confirming, setConfirming] = useState(false);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const isSettled = currentStatus === AlertStatus.RESOLVED || currentStatus === AlertStatus.AUTO_CLOSED;

  if (isSettled) {
    return (
      <div className="flex items-center gap-2 px-5 py-3.5 border-t border-bg-border bg-bg-surface">
        <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="text-emerald-400">
            <polyline points="20,6 9,17 4,12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span className="text-sm font-semibold text-emerald-400">
          Alert {currentStatus === AlertStatus.RESOLVED ? 'Resolved' : 'Auto-Closed'}
        </span>
        <span className="text-xs text-text-muted ml-1">— no further action required.</span>
      </div>
    );
  }

  async function handleConfirm() {
    setLoading(true);
    // Simulate async operation
    await new Promise((r) => setTimeout(r, 600));
    onResolve(alertId, notes);
    setLoading(false);
    setConfirming(false);
    setNotes('');
  }

  if (!confirming) {
    return (
      <div className="flex items-center gap-3 px-5 py-3.5 border-t border-bg-border bg-bg-surface flex-wrap">
        <Button
          variant="primary"
          size="md"
          onClick={() => setConfirming(true)}
          icon={
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <polyline points="20,6 9,17 4,12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }
        >
          Mark as Resolved
        </Button>
        <p className="text-xs text-text-muted">This will close the alert and notify the team.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 px-5 py-4 border-t border-bg-border bg-bg-surface">
      <p className="text-sm font-semibold text-text-primary">Confirm Resolution</p>
      <textarea
        className={clsx(
          'w-full rounded-lg border border-bg-border bg-bg-base text-sm text-text-primary',
          'placeholder-text-muted px-3 py-2 resize-none outline-none',
          'focus:border-blue-500 transition-colors'
        )}
        rows={3}
        placeholder="Add resolution notes (optional)..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        aria-label="Resolution notes"
      />
      <div className="flex items-center gap-2">
        <Button
          variant="primary"
          size="sm"
          loading={loading}
          onClick={handleConfirm}
          icon={
            !loading ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <polyline points="20,6 9,17 4,12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : undefined
          }
        >
          Confirm
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => { setConfirming(false); setNotes(''); }}
          disabled={loading}
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}
