import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { READING_PLAN, DailyReading } from '../data/readingPlan';

interface ReadingState {
  completedDays: Set<number>; // days 1-365 that are done
  currentDay: number;         // active plan day (1-365)
  bookmarkedVerses: Array<{ book: string; chapter: number; verse: number; text: string }>;

  // Actions
  markDayComplete: (day: number) => void;
  isDayComplete: (day: number) => boolean;
  getTodayReading: () => DailyReading;
  getProgress: () => number; // 0-1
  addBookmark: (v: { book: string; chapter: number; verse: number; text: string }) => void;
  removeBookmark: (book: string, chapter: number, verse: number) => void;
  isBookmarked: (book: string, chapter: number, verse: number) => boolean;
  loadFromStorage: () => Promise<void>;
  saveToStorage: () => Promise<void>;
}

export const useReadingStore = create<ReadingState>((set, get) => ({
  completedDays: new Set<number>(),
  currentDay: 1,
  bookmarkedVerses: [],

  markDayComplete: (day) => {
    const state = get();
    const updated = new Set(state.completedDays);
    updated.add(day);
    const nextDay = Math.min(day + 1, 365);
    set({
      completedDays: updated,
      currentDay: state.completedDays.has(day) ? state.currentDay : nextDay,
    });
    get().saveToStorage();
  },

  isDayComplete: (day) => get().completedDays.has(day),

  getTodayReading: () => {
    const day = get().currentDay;
    return READING_PLAN[day - 1] ?? READING_PLAN[0];
  },

  getProgress: () => {
    return get().completedDays.size / 365;
  },

  addBookmark: (v) => {
    const state = get();
    const exists = state.bookmarkedVerses.some(
      (b) => b.book === v.book && b.chapter === v.chapter && b.verse === v.verse
    );
    if (!exists) {
      set({ bookmarkedVerses: [v, ...state.bookmarkedVerses] });
      get().saveToStorage();
    }
  },

  removeBookmark: (book, chapter, verse) => {
    set((s) => ({
      bookmarkedVerses: s.bookmarkedVerses.filter(
        (b) => !(b.book === book && b.chapter === chapter && b.verse === verse)
      ),
    }));
    get().saveToStorage();
  },

  isBookmarked: (book, chapter, verse) =>
    get().bookmarkedVerses.some(
      (b) => b.book === book && b.chapter === chapter && b.verse === verse
    ),

  loadFromStorage: async () => {
    try {
      const raw = await AsyncStorage.getItem('readingStore');
      if (raw) {
        const saved = JSON.parse(raw);
        set({
          completedDays: new Set<number>(saved.completedDays ?? []),
          currentDay: saved.currentDay ?? 1,
          bookmarkedVerses: saved.bookmarkedVerses ?? [],
        });
      }
    } catch {
      // first launch
    }
  },

  saveToStorage: async () => {
    try {
      const { completedDays, currentDay, bookmarkedVerses } = get();
      await AsyncStorage.setItem(
        'readingStore',
        JSON.stringify({
          completedDays: Array.from(completedDays),
          currentDay,
          bookmarkedVerses,
        })
      );
    } catch {
      // storage error
    }
  },
}));
