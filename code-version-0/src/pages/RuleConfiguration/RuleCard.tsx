import { Rule } from '../../types/rule.types';
import { useRuleStore } from '../../store/ruleStore';

interface RuleCardProps {
  rule: Rule;
  onEdit: (id: string) => void;
}

export function RuleCard({ rule, onEdit }: RuleCardProps) {
  const { toggleRule } = useRuleStore();

  const getSeverityBadge = () => {
    // If severity is explicitly defined in mock data, use it. Otherwise compute a fallback.
    const severity = rule.severity || 'INFO';
    
    switch (severity.toUpperCase()) {
      case 'CRITICAL':
        return <span className="text-2xs font-bold tracking-wider px-2 py-0.5 rounded bg-red-500/10 text-red-500">CRITICAL</span>;
      case 'WARNING':
        return <span className="text-2xs font-bold tracking-wider px-2 py-0.5 rounded bg-amber-500/10 text-amber-500">WARNING</span>;
      case 'INFO':
        return <span className="text-2xs font-bold tracking-wider px-2 py-0.5 rounded bg-blue-500/10 text-blue-500">INFO</span>;
      case 'DRAFT':
        return <span className="text-2xs font-bold tracking-wider px-2 py-0.5 rounded bg-slate-500/10 text-slate-400">DRAFT</span>;
      default:
        return <span className="text-2xs font-bold tracking-wider px-2 py-0.5 rounded bg-slate-500/10 text-slate-400">{severity}</span>;
    }
  };

  return (
    <div className={`flex flex-col rounded-xl border transition-all duration-200 ${
      rule.active 
        ? 'bg-bg-surface border-bg-border/50 shadow-sm hover:border-blue-500/30 hover:shadow-glow-blue/10' 
        : 'bg-bg-base border-bg-border/30 border-dashed opacity-80'
    }`}>
      
      {/* Header: Title, Target/Source, Badge */}
      <div className="p-5 pb-4 flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className={`text-base font-bold truncate ${rule.active ? 'text-text-primary' : 'text-text-muted italic'}`}>
            {rule.name}
          </h3>
          <p className="text-xs text-text-muted mt-1 uppercase tracking-wide font-medium truncate">
            {rule.target || rule.alertType}
          </p>
        </div>
        <div className="flex-shrink-0">
          {getSeverityBadge()}
        </div>
      </div>

      {/* Body: Condition Monospace Block */}
      <div className="px-4 pb-4 flex-1">
        <div className={`p-3 rounded-lg border font-mono text-xs leading-relaxed ${
          rule.active 
            ? 'bg-bg-base/50 border-bg-border/30 text-text-secondary shadow-inner' 
            : 'bg-transparent border-transparent text-text-muted opacity-70'
        }`}>
          {rule.condition.split('\n').map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      </div>

      {/* Footer: Toggle and Edit */}
      <div className="p-3 px-4 border-t border-bg-border/30 flex items-center justify-between bg-bg-hover/5 rounded-b-xl">
        <div className="flex items-center gap-3">
          <button
            type="button"
            role="switch"
            aria-checked={rule.active}
            onClick={() => toggleRule(rule.id)}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base ${
              rule.active ? 'bg-blue-500' : 'bg-bg-border'
            }`}
          >
            <span className="sr-only">Toggle {rule.name}</span>
            <span
              aria-hidden="true"
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                rule.active ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
          
          <span className={`text-sm font-medium ${rule.active ? 'text-text-secondary' : 'text-text-muted'}`}>
            {rule.severity?.toUpperCase() === 'DRAFT' ? 'Disabled' : rule.active ? 'Active' : 'Paused'}
          </span>
        </div>

        <button
          onClick={() => onEdit(rule.id)}
          className="p-2 -mr-2 text-text-muted hover:text-text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md"
          title="Edit Rule"
          aria-label="Edit Rule"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
          </svg>
        </button>
      </div>

    </div>
  );
}
