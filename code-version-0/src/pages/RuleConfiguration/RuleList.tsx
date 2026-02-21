import { Rule } from '../../types/rule.types';
import { RuleCard } from './RuleCard';

interface RuleListProps {
  rules: Rule[];
  onEditRule: (id: string) => void;
}

export function RuleList({ rules, onEditRule }: RuleListProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* CSS Grid for rule cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {rules.map((rule) => (
          <RuleCard 
            key={rule.id} 
            rule={rule} 
            onEdit={onEditRule}
          />
        ))}
        {rules.length === 0 && (
          <div className="col-span-full py-12 text-center border border-bg-border/50 border-dashed rounded-xl bg-bg-surface/50">
            <p className="text-text-muted">No rules match the current filters.</p>
          </div>
        )}
      </div>

      {/* Load more button matching mockup */}
      {rules.length > 0 && (
        <div className="flex justify-center mt-4">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-bg-border/50 bg-bg-surface hover:bg-bg-hover text-sm font-medium text-text-primary transition-colors">
            Load more rules
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
