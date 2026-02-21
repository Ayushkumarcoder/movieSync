import { useState, useEffect } from 'react';
import { useRuleStore } from '../../store/ruleStore';
import { useUIStore } from '../../store/uiStore';
import { RuleAction, AlertSource } from '../../types/enums';
import type { Rule } from '../../types/rule.types';

interface RuleEditModalProps {
  ruleId?: string | null;
  onClose: () => void;
}

const DEFAULT_RULE: Partial<Rule> = {
  name: 'New Custom Rule',
  alertType: AlertSource.PERFORMANCE,
  action: RuleAction.NOTIFY_SUPERVISOR,
  thresholdCount: 1,
  timeWindowMinutes: 5,
  condition: 'Custom logic definition',
  target: 'GLOBAL',
  severity: 'INFO',
  active: true,
};

export function RuleEditModal({ ruleId, onClose }: RuleEditModalProps) {
  const { rules, updateRule, addRule } = useRuleStore();
  const { addToast } = useUIStore();

  const originalRule = ruleId ? rules.find((r) => r.id === ruleId) : DEFAULT_RULE;
  const [formData, setFormData] = useState<Partial<Rule>>({});
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    if (originalRule) {
      setFormData({
        name: originalRule.name,
        alertType: originalRule.alertType,
        action: originalRule.action,
        thresholdCount: originalRule.thresholdCount,
        timeWindowMinutes: originalRule.timeWindowMinutes,
        condition: originalRule.condition,
      });
    }
  }, [originalRule]);

  if (!originalRule) return null;

  const handleChange = (field: keyof Rule, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (ruleId) {
      updateRule(ruleId, formData);
      addToast({
        message: `Rule "${originalRule.name}" updated successfully.`,
        type: 'success',
      });
    } else {
      addRule({
        name: formData.name || 'New Custom Rule',
        alertType: (formData.alertType as AlertSource) || AlertSource.PERFORMANCE,
        action: (formData.action as RuleAction) || RuleAction.NOTIFY_SUPERVISOR,
        thresholdCount: formData.thresholdCount || 1,
        timeWindowMinutes: formData.timeWindowMinutes || 1,
        condition: `Trigger ${formData.action} if ${formData.alertType} > ${formData.thresholdCount} in ${formData.timeWindowMinutes}m`,
        target: 'GLOBAL',
        severity: 'INFO',
        active: true,
      });
      addToast({
        message: `New rule created successfully.`,
        type: 'success',
      });
    }
    onClose();
  };

  const isChanged = (field: keyof Rule) => {
    return formData[field] !== originalRule[field];
  };

  const hasChanges = Object.keys(formData).some(
    (key) => formData[key as keyof Rule] !== originalRule[key as keyof Rule]
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-bg-base/80 backdrop-blur-sm" 
        onClick={onClose} 
      />
      <div className="relative w-full max-w-lg bg-bg-card border border-bg-border rounded-xl shadow-xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-5 border-b border-bg-border/50">
          <div>
            <h2 className="text-lg font-semibold text-text">{ruleId ? 'Edit Rule' : 'Create New Rule'}</h2>
            <p className="text-sm text-text-muted mt-1">{ruleId ? originalRule.name : 'Configure escalation logic and parameters'}</p>
          </div>
          <button onClick={onClose} className="p-2 text-text-muted hover:text-text-primary rounded-lg transition-colors bg-bg-hover/50">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-5 flex-1 overflow-y-auto">
          {!previewMode ? (
            <div className="space-y-4">
              {!ruleId && (
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1.5">Rule Name</label>
                  <input 
                    type="text"
                    value={formData.name || ''}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="e.g. CPU Spike Detection"
                    className="w-full px-3 py-2 bg-bg-base border border-bg-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1.5">Alert Type</label>
                <select 
                  value={formData.alertType}
                  onChange={(e) => handleChange('alertType', e.target.value as AlertSource)}
                  className="w-full px-3 py-2 bg-bg-base border border-bg-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  {Object.values(AlertSource).map((source) => (
                    <option key={source} value={source}>{source}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-muted mb-1.5">Action</label>
                <select 
                  value={formData.action}
                  onChange={(e) => handleChange('action', e.target.value as RuleAction)}
                  className="w-full px-3 py-2 bg-bg-base border border-bg-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  {Object.values(RuleAction).map((action) => (
                    <option key={action} value={action}>{action}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1.5">Threshold Count</label>
                  <input 
                    type="number"
                    min="1"
                    value={formData.thresholdCount || 1}
                    onChange={(e) => handleChange('thresholdCount', Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full px-3 py-2 bg-bg-base border border-bg-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-1.5">Time Window (mins)</label>
                  <input 
                    type="number"
                    min="1"
                    value={formData.timeWindowMinutes || 1}
                    onChange={(e) => handleChange('timeWindowMinutes', Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full px-3 py-2 bg-bg-base border border-bg-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-amber-500/10 border border-amber-500/20 text-text rounded-lg p-4 text-sm flex gap-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-amber-500 shrink-0">
                  <path d="M12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 8V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M11.995 16H12.005" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p>Please review the proposed changes before saving. This will immediately affect live alert processing.</p>
              </div>

              <div className="bg-bg-base rounded-lg border border-bg-border font-mono text-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-bg-hover/50 text-text-muted">
                    <tr>
                      <th className="px-4 py-2 font-medium">Property</th>
                      <th className="px-4 py-2 font-medium">Original</th>
                      <th className="px-4 py-2 font-medium">New</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {Object.keys(formData).map((key) => {
                      const field = key as keyof Rule;
                      const changed = isChanged(field);
                      if (!changed && !['alertType', 'action'].includes(key)) return null;

                      return (
                        <tr key={key} className={changed ? 'bg-blue-500/5' : ''}>
                          <td className={`px-4 py-2 ${changed ? 'text-blue-400 font-medium' : 'text-text-muted'}`}>{key}</td>
                          <td className="px-4 py-2 text-text-primary line-through opacity-70 border-r border-bg-border/50">{String(originalRule[field])}</td>
                          <td className={`px-4 py-2 ${changed ? 'text-green-400 font-medium' : 'text-text-primary'}`}>{String(formData[field])}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="p-5 border-t border-bg-border/50 flex justify-end gap-3 bg-bg-hover/30">
          <button 
            type="button" 
            onClick={() => previewMode ? setPreviewMode(false) : onClose()}
            className="px-4 py-2 text-sm font-medium text-text-primary bg-bg-hover hover:bg-bg-border/50 rounded-lg transition-colors border border-bg-border"
          >
            {previewMode ? 'Back to Edit' : 'Cancel'}
          </button>
          
          {!previewMode ? (
            <button 
              type="button" 
              onClick={() => setPreviewMode(true)}
              disabled={ruleId ? !hasChanges : !formData.name}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow transition-colors"
            >
              Review {ruleId ? 'Changes' : 'Configuration'}
            </button>
          ) : (
            <button 
              type="button" 
              onClick={handleSave}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow transition-colors"
            >
              {ruleId ? 'Confirm and Save' : 'Create Rule'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
