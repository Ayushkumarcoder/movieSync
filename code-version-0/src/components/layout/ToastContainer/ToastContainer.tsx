import clsx from 'clsx';
import { useUIStore } from '../../../store/uiStore';
import type { Toast } from '../../../store/uiStore';

const TOAST_CONFIG: Record<Toast['type'], { bar: string; icon: React.ReactNode }> = {
  success: {
    bar: 'bg-emerald-500',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-emerald-400 flex-shrink-0">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <polyline points="9,12 11,14 15,10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  error: {
    bar: 'bg-red-500',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-red-400 flex-shrink-0">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M15 9l-6 6M9 9l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  warning: {
    bar: 'bg-amber-500',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-amber-400 flex-shrink-0">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="2"/>
        <line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  info: {
    bar: 'bg-blue-500',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-blue-400 flex-shrink-0">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <line x1="12" y1="16" x2="12.01" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
};

/** Toast notification container — fixed bottom-right, auto-stacking */
export function ToastContainer() {
  const { toasts, removeToast } = useUIStore();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((toast) => {
        const cfg = TOAST_CONFIG[toast.type];
        return (
          <div
            key={toast.id}
            className={clsx(
              'pointer-events-auto flex items-center gap-3 min-w-[280px] max-w-[380px]',
              'bg-bg-surface border border-bg-border rounded-lg shadow-2xl px-4 py-3',
              'animate-fade-in overflow-hidden relative'
            )}
            role="status"
          >
            {/* Left accent bar */}
            <div className={clsx('absolute left-0 inset-y-0 w-1 rounded-l-lg', cfg.bar)} />
            <div className="pl-1 flex items-center gap-3 flex-1 min-w-0">
              {cfg.icon}
              <span className="text-sm text-text-primary font-medium truncate">{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-text-muted hover:text-text-primary transition-colors flex-shrink-0"
              aria-label="Dismiss notification"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        );
      })}
    </div>
  );
}
