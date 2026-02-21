import clsx from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'ghost' | 'danger' | 'outline';
type Size    = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  loading?: boolean;
  children?: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary : 'bg-blue-600 hover:bg-blue-500 text-white border-transparent shadow-glow-blue',
  ghost   : 'bg-transparent hover:bg-bg-hover text-text-secondary hover:text-text-primary border-bg-border',
  danger  : 'bg-red-600 hover:bg-red-500 text-white border-transparent shadow-glow-red',
  outline : 'bg-transparent hover:bg-bg-hover text-text-primary border-bg-border',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-2.5 py-1 text-xs gap-1.5',
  md: 'px-3.5 py-1.5 text-sm gap-2',
  lg: 'px-5 py-2 text-base gap-2',
};

/**
 * Reusable Button component with variant, size, and loading state support.
 */
export function Button({ variant = 'ghost', size = 'md', icon, loading, children, className, disabled, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center font-semibold rounded border transition-all',
        variantClasses[variant],
        sizeClasses[size],
        (loading || disabled) && 'opacity-50 cursor-not-allowed',
        className
      )}
      disabled={loading || disabled}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="32" strokeDashoffset="32"/>
        </svg>
      ) : icon}
      {children}
    </button>
  );
}
