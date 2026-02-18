import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string; // ISO date
}

const ALL_ACHIEVEMENTS: Achievement[] = [
  { id: 'first_day', title: 'First Step', description: 'Complete your first reading', icon: '🌱' },
  { id: 'streak_7', title: 'Week Warrior', description: '7-day reading streak', icon: '🔥' },
  { id: 'streak_30', title: 'Monthly Devotion', description: '30-day reading streak', icon: '⚡' },
  { id: 'streak_100', title: 'Century', description: '100-day reading streak', icon: '💯' },
  { id: 'streak_365', title: 'Year of Faith', description: 'Complete the full 365-day plan', icon: '👑' },
  { id: 'ot_complete', title: 'Old Testament Done', description: 'Finished the Old Testament', icon: '📜' },
  { id: 'nt_complete', title: 'New Testament Done', description: 'Finished the New Testament', icon: '✝️' },
  { id: 'ai_10', title: 'Seeker', description: 'Used AI explanation 10 times', icon: '🤖' },
  { id: 'psalms_complete', title: 'Psalms Singer', description: 'Read all 150 Psalms', icon: '🎵' },
  { id: 'gospels_complete', title: 'Gospel Reader', description: 'Read all 4 Gospels', icon: '✨' },
];

interface UserState {
  name: string;
  isPremium: boolean;
  currentStreak: number;
  longestStreak: number;
  lastReadDate: string | null; // ISO date string YYYY-MM-DD
  totalDaysRead: number;
  aiUsageTodayCount: number;
  aiUsageDate: string | null;
  achievements: Achievement[];
  aiExplanationsTotal: number;
  // Actions
  setName: (name: string) => void;
  setPremium: (v: boolean) => void;
  markTodayRead: () => void;
  incrementAIUsage: () => void;
  canUseAI: () => boolean;
  checkAndUpdateStreak: () => void;
  unlockAchievement: (id: string) => void;
  loadFromStorage: () => Promise<void>;
  saveToStorage: () => Promise<void>;
}

const FREE_AI_LIMIT = 3;

function todayStr() {
  return new Date().toISOString().split('T')[0];
}

export const useUserStore = create<UserState>((set, get) => ({
  name: '',
  isPremium: false,
  currentStreak: 0,
  longestStreak: 0,
  lastReadDate: null,
  totalDaysRead: 0,
  aiUsageTodayCount: 0,
  aiUsageDate: null,
  achievements: ALL_ACHIEVEMENTS,
  aiExplanationsTotal: 0,

  setName: (name) => {
    set({ name });
    get().saveToStorage();
  },

  setPremium: (isPremium) => {
    set({ isPremium });
    get().saveToStorage();
  },

  markTodayRead: () => {
    const state = get();
    const today = todayStr();
    if (state.lastReadDate === today) return; // already marked today

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    const newStreak =
      state.lastReadDate === yesterdayStr ? state.currentStreak + 1 : 1;

    const newLongest = Math.max(newStreak, state.longestStreak);
    const newTotal = state.totalDaysRead + 1;

    set({
      lastReadDate: today,
      currentStreak: newStreak,
      longestStreak: newLongest,
      totalDaysRead: newTotal,
    });

    // Check streak achievements
    if (newTotal === 1) get().unlockAchievement('first_day');
    if (newStreak >= 7) get().unlockAchievement('streak_7');
    if (newStreak >= 30) get().unlockAchievement('streak_30');
    if (newStreak >= 100) get().unlockAchievement('streak_100');
    if (newStreak >= 365) get().unlockAchievement('streak_365');

    get().saveToStorage();
  },

  incrementAIUsage: () => {
    const state = get();
    const today = todayStr();
    const count =
      state.aiUsageDate === today ? state.aiUsageTodayCount + 1 : 1;

    set({
      aiUsageTodayCount: count,
      aiUsageDate: today,
      aiExplanationsTotal: state.aiExplanationsTotal + 1,
    });

    const total = get().aiExplanationsTotal;
    if (total >= 10) get().unlockAchievement('ai_10');

    get().saveToStorage();
  },

  canUseAI: () => {
    const state = get();
    if (state.isPremium) return true;
    const today = todayStr();
    if (state.aiUsageDate !== today) return true;
    return state.aiUsageTodayCount < FREE_AI_LIMIT;
  },

  checkAndUpdateStreak: () => {
    const state = get();
    const today = todayStr();
    if (state.lastReadDate === today) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yStr = yesterday.toISOString().split('T')[0];

    if (state.lastReadDate !== yStr && state.currentStreak > 0) {
      set({ currentStreak: 0 });
      get().saveToStorage();
    }
  },

  unlockAchievement: (id) => {
    const state = get();
    const updated = state.achievements.map((a) =>
      a.id === id && !a.unlockedAt
        ? { ...a, unlockedAt: new Date().toISOString() }
        : a
    );
    set({ achievements: updated });
  },

  loadFromStorage: async () => {
    try {
      const raw = await AsyncStorage.getItem('userStore');
      if (raw) {
        const saved = JSON.parse(raw);
        set({ ...saved });
        get().checkAndUpdateStreak();
      }
    } catch {
      // first launch, use defaults
    }
  },

  saveToStorage: async () => {
    try {
      const {
        name, isPremium, currentStreak, longestStreak, lastReadDate,
        totalDaysRead, aiUsageTodayCount, aiUsageDate, achievements,
        aiExplanationsTotal,
      } = get();
      await AsyncStorage.setItem(
        'userStore',
        JSON.stringify({
          name, isPremium, currentStreak, longestStreak, lastReadDate,
          totalDaysRead, aiUsageTodayCount, aiUsageDate, achievements,
          aiExplanationsTotal,
        })
      );
    } catch {
      // storage error, silently continue
    }
  },
}));
