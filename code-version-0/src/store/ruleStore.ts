import { create } from 'zustand';
import type { Rule } from '../types/rule.types';
import { MOCK_RULES } from '../services/api/mock/data';

interface RuleState {
  rules: Rule[];

  // Actions
  toggleRule: (id: string) => void;
  updateRule: (id: string, updates: Partial<Rule>) => void;
  addRule: (rule: Omit<Rule, 'id'>) => void;
}

/**
 * Zustand store for managing escalation and auto-close rules.
 */
export const useRuleStore = create<RuleState>((set) => ({
  rules: MOCK_RULES,

  toggleRule: (id) =>
    set((state) => ({
      rules: state.rules.map((rule) =>
        rule.id === id ? { ...rule, active: !rule.active } : rule
      ),
    })),

  updateRule: (id, updates) =>
    set((state) => ({
      rules: state.rules.map((rule) =>
        rule.id === id ? { ...rule, ...updates } : rule
      ),
    })),

  addRule: (ruleDef) =>
    set((state) => {
      const newId = `RULE-CUS-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
      const newRule: Rule = {
        ...ruleDef,
        id: newId,
        active: true,
      };
      return { rules: [newRule, ...state.rules] };
    }),
}));
