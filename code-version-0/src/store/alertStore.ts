import { create } from 'zustand';
import { Severity, AlertStatus } from '../types/enums';
import type { Alert } from '../types/alert.types';
import { MOCK_ALERTS } from '../services/api/mock/data';

interface FilterState {
  severity: Severity | 'all';
  status: AlertStatus | 'all';
  search: string;
  page: number;
  pageSize: number;
}

interface AlertState {
  alerts: Alert[];
  filters: FilterState;
  selectedAlertId: string | null;

  // Actions
  setAlerts: (alerts: Alert[]) => void;
  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  resetFilters: () => void;
  selectAlert: (id: string | null) => void;
  resolveAlert: (id: string) => void;
  addAlert: (alert: Alert) => void;
}

const DEFAULT_FILTERS: FilterState = {
  severity: 'all',
  status: 'all',
  search: '',
  page: 1,
  pageSize: 15,
};

/**
 * Zustand store for alert data and filtering state.
 * Centralises all alert operations to avoid prop-drilling.
 */
export const useAlertStore = create<AlertState>((set) => ({
  alerts: MOCK_ALERTS,
  filters: DEFAULT_FILTERS,
  selectedAlertId: null,

  setAlerts: (alerts) => set({ alerts }),

  setFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value, page: key !== 'page' ? 1 : state.filters.page },
    })),

  resetFilters: () => set({ filters: DEFAULT_FILTERS }),

  selectAlert: (id) => set({ selectedAlertId: id }),

  resolveAlert: (id) =>
    set((state) => ({
      alerts: state.alerts.map((a) =>
        a.id === id ? { ...a, status: AlertStatus.RESOLVED } : a
      ),
    })),

  addAlert: (alert) =>
    set((state) => ({ alerts: [alert, ...state.alerts] })),
}));
