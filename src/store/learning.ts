import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { AppLanguage, MainTab, ThemePreference } from '../types';

export type TabKey = MainTab;

export interface QuizResult {
  score: number;
  passed: boolean;
  attempts: number;
  updatedAt: string;
}

export interface TimestampNote {
  id: string;
  seconds: number;
  text: string;
}

interface LearningState {
  activeTab: TabKey;
  themePreference: ThemePreference;
  language: AppLanguage;
  enrolledIds: string[];
  completedLessonIds: Record<string, boolean>;
  quizScores: Record<string, QuizResult>;
  notesByLesson: Record<string, TimestampNote[]>;

  setActiveTab: (tab: TabKey) => void;
  setThemePreference: (pref: ThemePreference) => void;
  setLanguage: (language: AppLanguage) => void;
  enrollCourse: (courseId: string) => void;
  unenrollCourse: (courseId: string) => void;
  markLessonCompleted: (lessonId: string) => void;
  recordQuizScore: (lessonId: string, score: number, passingScore?: number) => QuizResult;
  saveLessonNote: (lessonId: string, note: TimestampNote) => void;
  updateLessonNote: (lessonId: string, noteId: string, text: string) => void;
  deleteLessonNote: (lessonId: string, noteId: string) => void;
  resetProgress: () => void;
}

export const useLearning = create<LearningState>()(
  persist(
    (set, get) => ({
      activeTab: 'Explore',
      themePreference: 'light',
      language: 'en',
      enrolledIds: ['applied-ai-agents'],
      completedLessonIds: {},
      quizScores: {},
      notesByLesson: {},

      setActiveTab: (activeTab) => set({ activeTab }),
      setThemePreference: (themePreference) => set({ themePreference }),
      setLanguage: (language) => set({ language }),

      enrollCourse: (courseId) =>
        set((state) =>
          state.enrolledIds.includes(courseId)
            ? state
            : { enrolledIds: [...state.enrolledIds, courseId] },
        ),

      unenrollCourse: (courseId) =>
        set((state) => ({
          enrolledIds: state.enrolledIds.filter((id) => id !== courseId),
        })),

      markLessonCompleted: (lessonId) =>
        set((state) => ({
          completedLessonIds: { ...state.completedLessonIds, [lessonId]: true },
        })),

      recordQuizScore: (lessonId, score, passingScore = 70) => {
        const clampedScore = Math.max(0, Math.min(100, Math.round(score)));
        const prev = get().quizScores[lessonId];
        const passed = clampedScore >= passingScore;
        const result: QuizResult = {
          score: Math.max(prev?.score ?? 0, clampedScore),
          passed: Boolean(prev?.passed) || passed,
          attempts: (prev?.attempts ?? 0) + 1,
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          quizScores: { ...state.quizScores, [lessonId]: result },
          completedLessonIds: passed
            ? { ...state.completedLessonIds, [lessonId]: true }
            : state.completedLessonIds,
        }));

        return result;
      },

      saveLessonNote: (lessonId, note) =>
        set((state) => ({
          notesByLesson: {
            ...state.notesByLesson,
            [lessonId]: [note, ...(state.notesByLesson[lessonId] ?? [])],
          },
        })),

      updateLessonNote: (lessonId, noteId, text) =>
        set((state) => ({
          notesByLesson: {
            ...state.notesByLesson,
            [lessonId]: (state.notesByLesson[lessonId] ?? []).map((n) =>
              n.id === noteId ? { ...n, text } : n,
            ),
          },
        })),

      deleteLessonNote: (lessonId, noteId) =>
        set((state) => ({
          notesByLesson: {
            ...state.notesByLesson,
            [lessonId]: (state.notesByLesson[lessonId] ?? []).filter((n) => n.id !== noteId),
          },
        })),

      resetProgress: () =>
        set({
          enrolledIds: [],
          completedLessonIds: {},
          quizScores: {},
          notesByLesson: {},
        }),
    }),
    {
      name: 'learnnow-learning-store',
      storage: createJSONStorage(() => AsyncStorage),
      version: 2,
      migrate: (persistedState) => {
        const state = (persistedState as Partial<LearningState> & { activeTab?: string }) ?? {};
        const rawTheme = state.themePreference as string | undefined;
        const rawTab = state.activeTab;
        const normalizedTab: TabKey =
          rawTab === 'Learn' || rawTab === 'Search' || rawTab === 'Settings'
            ? rawTab
            : 'Explore';

        return {
          ...state,
          activeTab: normalizedTab,
          themePreference: rawTheme === 'dark' ? 'dark' : 'light',
          language: state.language === 'ur-en' ? 'ur-en' : 'en',
          enrolledIds: Array.isArray(state.enrolledIds) ? state.enrolledIds : ['applied-ai-agents'],
          completedLessonIds: state.completedLessonIds ?? {},
          quizScores: state.quizScores ?? {},
          notesByLesson: state.notesByLesson ?? {},
        };
      },
      partialize: (state) => ({
        themePreference: state.themePreference,
        language: state.language,
        enrolledIds: state.enrolledIds,
        completedLessonIds: state.completedLessonIds,
        quizScores: state.quizScores,
        notesByLesson: state.notesByLesson,
      }),
    },
  ),
);