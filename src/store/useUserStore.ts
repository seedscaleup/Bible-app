import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { User, UserRole } from '../types';

const STORAGE_KEY = '@synapse/user';

type State = {
  user: User | null;
  login: (name: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  loadFromStorage: () => Promise<void>;
  switchRole: (role: UserRole) => Promise<void>;
};

export const useUserStore = create<State>((set, get) => ({
  user: null,

  login: async (name, role) => {
    const user: User = {
      id: `u-${Date.now()}`,
      name,
      role,
    };
    set({ user });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  },

  logout: async () => {
    set({ user: null });
    await AsyncStorage.removeItem(STORAGE_KEY);
  },

  loadFromStorage: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) set({ user: JSON.parse(raw) });
    } catch {
      // silent
    }
  },

  switchRole: async (role) => {
    const current = get().user;
    if (!current) return;
    const next = { ...current, role };
    set({ user: next });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  },
}));
