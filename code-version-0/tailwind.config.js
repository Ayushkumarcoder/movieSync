/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand / Background
        'bg-base':    '#0A1929',
        'bg-surface': '#0F2744',
        'bg-card':    '#112240',
        'bg-hover':   '#162B4F',
        'bg-border':  '#1E3A5F',
        // Semantic
        'critical':   '#EF4444',
        'warning':    '#F59E0B',
        'info':       '#3B82F6',
        'success':    '#10B981',
        'muted':      '#6B7280',
        // Text
        'text-primary':   '#E2E8F0',
        'text-secondary': '#94A3B8',
        'text-muted':     '#64748B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        '2xs': '0.625rem',
        'xs':  '0.75rem',
        'sm':  '0.8125rem',
        'base':'0.875rem',
        'lg':  '1rem',
        'xl':  '1.125rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      borderRadius: {
        'sm': '4px',
        'DEFAULT': '8px',
        'md': '10px',
        'lg': '14px',
        'xl': '18px',
      },
      boxShadow: {
        'card':      '0 2px 16px rgba(0,0,0,0.3)',
        'card-hover':'0 4px 24px rgba(0,0,0,0.4)',
        'glow-blue': '0 0 12px rgba(59,130,246,0.25)',
        'glow-red':  '0 0 12px rgba(239,68,68,0.25)',
      },
      animation: {
        'pulse-fast':  'pulse 1s cubic-bezier(0.4,0,0.6,1) infinite',
        'fade-in':     'fadeIn 0.2s ease-out',
        'slide-in':    'slideIn 0.3s ease-out',
        'shimmer':     'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0', transform: 'translateY(4px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideIn: { from: { opacity: '0', transform: 'translateX(-8px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
    },
  },
  plugins: [],
}
