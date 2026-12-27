export type MainTab = 'Explore' | 'Learn' | 'Search' | 'Settings';

export type ThemePreference = 'system' | 'light' | 'dark';
export type AppLanguage = 'en' | 'ur-en';

export type ImageKey = 'ai' | 'business' | 'data' | 'design' | 'react' | 'hero';

export type SortOption = 'popular' | 'newest' | 'price-asc' | 'rating';
import type { NavigatorScreenParams } from '@react-navigation/native';


export interface Lesson {
  id: string;
  title: string;
  durationSec: number;
  videoKey: string;
  quizPassingScore: number;
  quizTimeLimitSec: number;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI & ML' | 'Web Dev' | 'Data Science' | 'Design' | 'UI/UX Design' | 'Business';
  subfield?: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  durationLabel: string;
  instructor: string;
  provider: string;
  rating: number;
  reviewCountLabel: string;
  learners: number;
  price: number;
  originalPrice: number;
  updatedLabel?: string;
  language?: string;
  isBestSeller?: boolean;
  isCertExam?: boolean;
  isCredential?: boolean;
  isTrending?: boolean;
  createdAt: string;
  imageKey: ImageKey;
  skills: string[];
  outcomes: string[];
  tools: string[];
  curriculum: { week: number; title: string; lessons: Lesson[] }[];
}

export interface TopicItem {
  id: string;
  label: Course['category'];
  icon: string;
  skills: string[];
}

export type MainTabParams = {
  Explore: undefined;
  Learn: undefined;
  Search: undefined;
  Settings: undefined;
};


export type RootStackParams = {
  Main: NavigatorScreenParams<MainTabParams> | undefined;
  Course: { course: Course };
  Lesson: { course: Course; lesson?: Lesson };
  Downloads: undefined;
  Notifications: undefined;
};