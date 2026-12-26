import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { ThemePreference } from '../types';

export type TabKey = 'Explore' | 'Learn' | 'Search' | 'Profile';

export interface QuizResult {
  score: number;
  passed: boolean;
  attempts: number;
  updatedAt: string;
}

interface LearningState {
  activeTab: TabKey;
  themePreference: ThemePreference;
  enrolledIds: string[];
  completedLessonIds: Record<string, boolean>;
  quizScores: Record<string, QuizResult>;

  setActiveTab: (tab: TabKey) => void;
  setThemePreference: (pref: ThemePreference) => void;
  enrollCourse: (courseId: string) => void;
  markLessonCompleted: (lessonId: string) => void;
  recordQuizScore: (lessonId: string, score: number, passingScore?: number) => QuizResult;
  resetProgress: () => void;
}

export const useLearning = create<LearningState>()(
  persist(
    (set, get) => ({
      activeTab: 'Explore',
      themePreference: 'system',
      enrolledIds: ['applied-ai-agents'],
      completedLessonIds: {},
      quizScores: {},

      setActiveTab: (activeTab) => set({ activeTab }),
      setThemePreference: (themePreference) => set({ themePreference }),

      enrollCourse: (courseId) =>
        set((state) =>
          state.enrolledIds.includes(courseId)
            ? state
            : { enrolledIds: [...state.enrolledIds, courseId] },
        ),

      markLessonCompleted: (lessonId) =>
        set((state) => ({
          completedLessonIds: { ...state.completedLessonIds, [lessonId]: true },
        })),

      recordQuizScore: (lessonId, score, passingScore = 70) => {
        const prev = get().quizScores[lessonId];
        const passed = score >= passingScore;
        const result: QuizResult = {
          score: Math.max(prev?.score ?? 0, score),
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

      resetProgress: () =>
        set({
          enrolledIds: [],
          completedLessonIds: {},
          quizScores: {},
        }),
    }),
    {
      name: 'learnnow-learning-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        themePreference: state.themePreference,
        enrolledIds: state.enrolledIds,
        completedLessonIds: state.completedLessonIds,
        quizScores: state.quizScores,
      }),
    },
  ),
);