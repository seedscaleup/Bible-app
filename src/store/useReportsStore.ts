import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { Report, ReportSeverity, ReportStatus } from '../types';
import { INITIAL_REPORTS } from '../data/mockData';

const STORAGE_KEY = '@synapse/reports';

type State = {
  reports: Report[];
  hydrated: boolean;
  loadFromStorage: () => Promise<void>;
  addReport: (data: {
    authorName: string;
    location: string;
    zoneId: string;
    comment: string;
    photoUri?: string;
    severity?: ReportSeverity;
  }) => Promise<Report>;
  updateStatus: (id: string, status: ReportStatus) => Promise<void>;
  countByZone: (zoneId: string) => number;
};

const persist = async (items: Report[]) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // silent
  }
};

export const useReportsStore = create<State>((set, get) => ({
  reports: INITIAL_REPORTS,
  hydrated: false,

  loadFromStorage: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        set({ reports: JSON.parse(raw), hydrated: true });
      } else {
        set({ hydrated: true });
      }
    } catch {
      set({ hydrated: true });
    }
  },

  addReport: async (data) => {
    const report: Report = {
      id: `r-${Date.now()}`,
      authorName: data.authorName,
      location: data.location,
      zoneId: data.zoneId,
      comment: data.comment,
      photoUri: data.photoUri,
      createdAt: new Date().toISOString(),
      status: 'en_attente',
      severity: data.severity ?? 'medium',
    };
    const next = [report, ...get().reports];
    set({ reports: next });
    await persist(next);
    return report;
  },

  updateStatus: async (id, status) => {
    const next = get().reports.map((r) => (r.id === id ? { ...r, status } : r));
    set({ reports: next });
    await persist(next);
  },

  countByZone: (zoneId) => get().reports.filter((r) => r.zoneId === zoneId).length,
}));
