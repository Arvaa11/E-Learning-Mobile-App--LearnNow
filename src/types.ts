export type ImageKey = 'ai' | 'business' | 'data' | 'design' | 'react' | 'hero';

export type SortOption = 'popular' | 'newest' | 'price-asc' | 'rating';

export interface Lesson {
  id: string;
  title: string;
  durationSec: number;
  videoKey: string;
  quizPassingScore: number; // 70% default in LearnNow
  quizTimeLimitSec: number; // 60s default in LearnNow
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI & ML' | 'Web Dev' | 'Data Science' | 'Design' | 'Business';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  durationLabel: string;
  instructor: string;
  provider: string;
  rating: number;
  reviewCountLabel: string;
  learners: number;
  price: number;
  originalPrice: number;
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