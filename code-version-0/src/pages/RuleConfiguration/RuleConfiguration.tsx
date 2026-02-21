import { useState, useRef, useEffect } from 'react';
import { RuleList } from './RuleList';
import { RuleEditModal } from './RuleEditModal';
import { useRuleStore } from '../../store/ruleStore';
import { useUIStore } from '../../store/uiStore';
import { AlertSource } from '../../types/enums';

type FilterCriterion = {
  type: 'severity' | 'alertType';
  value: string;
};

export function RulesPage() {
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);
  const [isCreatingRule, setIsCreatingRule] = useState(false);
  const [activeTab, setActiveTab] = useState<'All Rules' | 'Active' | 'Paused' | 'Drafts'>('All Rules');
  const [activeFilters, setActiveFilters] = useState<FilterCriterion[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);
  const { rules } = useRuleStore();
  const { addToast } = useUIStore();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsFilterOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getFilteredRules = () => {
    let filtered = rules;

    // Apply Tab Filter
    switch (activeTab) {
      case 'Active': filtered = filtered.filter(r => r.active && r.severity !== 'DRAFT'); break;
      case 'Paused': filtered = filtered.filter(r => !r.active && r.severity !== 'DRAFT'); break;
      case 'Drafts': filtered = filtered.filter(r => r.severity === 'DRAFT'); break;
    }

    // Apply Active Filters
    if (activeFilters.length > 0) {
      filtered = filtered.filter(rule => {
        return activeFilters.every(filter => {
          if (filter.type === 'severity') {
            return (rule.severity || 'INFO').toUpperCase() === filter.value.toUpperCase();
          }
          if (filter.type === 'alertType') {
            return rule.alertType === filter.value;
          }
          return true;
        });
      });
    }

    return filtered;
  };

  const toggleFilter = (type: 'severity' | 'alertType', value: string) => {
    setActiveFilters(prev => {
      const exists = prev.find(f => f.type === type && f.value === value);
      if (exists) {
        return prev.filter(f => !(f.type === type && f.value === value));
      } else {
        return [...prev, { type, value }];
      }
    });
  };

  const removeFilter = (type: 'severity' | 'alertType', value: string) => {
    setActiveFilters(prev => prev.filter(f => !(f.type === type && f.value === value)));
  };

  const activeCount = rules.filter(r => r.active && r.severity !== 'DRAFT').length;
  const pausedCount = rules.filter(r => !r.active && r.severity !== 'DRAFT').length;

  return (
    <div className="flex flex-col gap-4 p-4 animate-in fade-in duration-500 pb-12">
      {/* Header matching mockup */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-text-primary">Rule Configuration</h1>
          <p className="text-text-secondary mt-2">Manage logic and thresholds for system-wide incident escalations.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsCreatingRule(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors shadow-sm"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            New Rule
          </button>
          <button 
            onClick={() => addToast({ message: 'Rule engine settings configuration coming soon.', type: 'info' })}
            className="p-2 text-text-muted hover:text-text-primary hover:bg-bg-hover rounded-lg transition-colors bg-bg-surface border border-bg-border/50"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-6 border-b border-bg-border/50 overflow-x-auto no-scrollbar">
        {(['All Rules', 'Active', 'Paused', 'Drafts'] as const).map(tab => {
          let badge = null;
          if (tab === 'All Rules') badge = rules.length;
          if (tab === 'Active') badge = activeCount;
          if (tab === 'Paused') badge = pausedCount;

          const isActive = activeTab === tab;
          
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 px-1 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                isActive 
                  ? 'border-blue-500 text-blue-400' 
                  : 'border-transparent text-text-muted hover:text-text-primary'
              }`}
            >
              {tab}
              {badge !== null && (
                <span className={`px-2 py-0.5 rounded-full text-2xs ${isActive ? 'bg-blue-500/20' : 'bg-bg-hover'}`}>
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex items-center flex-wrap gap-3 py-1">
        <div className="relative" ref={filterRef}>
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md border transition-colors text-sm font-medium ${
              isFilterOpen || activeFilters.length > 0
                ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                : 'bg-bg-surface border-bg-border/50 text-text-secondary hover:text-text-primary'
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="21" x2="4" y2="14"/>
              <line x1="4" y1="10" x2="4" y2="3"/>
              <line x1="12" y1="21" x2="12" y2="12"/>
              <line x1="12" y1="8" x2="12" y2="3"/>
              <line x1="20" y1="21" x2="20" y2="16"/>
              <line x1="20" y1="12" x2="20" y2="3"/>
              <line x1="1" y1="14" x2="7" y2="14"/>
              <line x1="9" y1="8" x2="15" y2="8"/>
              <line x1="17" y1="16" x2="23" y2="16"/>
            </svg>
            Filter {activeFilters.length > 0 && `(${activeFilters.length})`}
          </button>
          
          {isFilterOpen && (
            <div className="absolute top-full left-0 mt-2 w-64 bg-bg-card border border-bg-border rounded-xl shadow-xl z-20 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
              <div className="p-3 border-b border-bg-border/50">
                <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Severity</h3>
                <div className="flex flex-col gap-1">
                  {['CRITICAL', 'WARNING', 'INFO'].map(sev => (
                    <label key={sev} className="flex items-center gap-2 px-2 py-1.5 hover:bg-bg-hover rounded-md cursor-pointer transition-colors text-sm text-text-primary">
                      <input 
                        type="checkbox" 
                        className="rounded border-bg-border bg-bg-base text-blue-500 focus:ring-blue-500 focus:ring-offset-bg-card cursor-pointer"
                        checked={activeFilters.some(f => f.type === 'severity' && f.value === sev)}
                        onChange={() => toggleFilter('severity', sev)}
                      />
                      {sev}
                    </label>
                  ))}
                </div>
              </div>
              <div className="p-3">
                <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Alert Type</h3>
                <div className="max-h-48 overflow-y-auto flex flex-col gap-1 pr-1 custom-scrollbar">
                  {Object.values(AlertSource).map(type => (
                    <label key={type} className="flex items-center gap-2 px-2 py-1.5 hover:bg-bg-hover rounded-md cursor-pointer transition-colors text-sm text-text-primary">
                      <input 
                        type="checkbox" 
                        className="rounded border-bg-border bg-bg-base text-blue-500 focus:ring-blue-500 focus:ring-offset-bg-card cursor-pointer"
                        checked={activeFilters.some(f => f.type === 'alertType' && f.value === type)}
                        onChange={() => toggleFilter('alertType', type)}
                      />
                      {type}
                    </label>
                  ))}
                </div>
              </div>
              {activeFilters.length > 0 && (
                <div className="p-2 border-t border-bg-border/50 bg-bg-hover/30">
                  <button 
                    onClick={() => setActiveFilters([])}
                    className="w-full py-1.5 text-xs font-medium text-text-muted hover:text-text-primary transition-colors text-center rounded hover:bg-bg-hover"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {activeFilters.map(filter => (
          <div key={`${filter.type}-${filter.value}`} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium animate-in fade-in zoom-in duration-200">
            {filter.value}
            <button onClick={() => removeFilter(filter.type, filter.value)} className="ml-1 hover:text-blue-300 opacity-70 hover:opacity-100 transition-opacity">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
        ))}
      </div>

      <RuleList rules={getFilteredRules()} onEditRule={setEditingRuleId} />

      {(editingRuleId || isCreatingRule) && (
        <RuleEditModal
          ruleId={editingRuleId}
          onClose={() => {
            setEditingRuleId(null);
            setIsCreatingRule(false);
          }}
        />
      )}
    </div>
  );
}
