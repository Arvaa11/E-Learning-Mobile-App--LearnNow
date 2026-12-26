import type { Course, SortOption } from '../types';

export interface TopicItem {
  id: string;
  label: Course['category'];
  icon: string;
  skills: string[];
}

export const COURSE_INCLUDES: string[] = [
  'Structured cohort pacing for the course duration',
  'HD video lectures with transcripts matching the listed syllabus',
  'Timestamped notes saved to your device/session',
  'Timed interactive quizzes (60s, 70% to pass) with review mode',
  'Certificate of completion & ongoing syllabus updates',
];

export const COURSE_FAQS: { q: string; a: string }[] = [
  {
    q: 'Do I need prior experience before enrolling?',
    a: 'Check the Level badge at the top of the page. Beginners can start with foundational weeks, while intermediate tracks assume basic familiarity with the core tools listed above.',
  },
  {
    q: 'How long do I have access to the course materials?',
    a: 'Once enrolled, you get ongoing access to the syllabus structure, notes, and future curriculum updates on both desktop and mobile.',
  },
  {
    q: 'Are projects and quizzes included?',
    a: 'Yes. Each track includes hands-on labs, structured weekly modules, and review checkpoints so you can verify your understanding as you go.',
  },
  {
    q: 'Can I switch between courses or browse the full catalog anytime?',
    a: 'Yes—go back to Explore or Search to compare syllabi, filter by rating or price, and jump into another track.',
  },
];

export const COURSE_TESTIMONIALS: { author: string; role: string; rating: string; quote: string }[] = [
  {
    author: 'Bilal Ahmed',
    role: 'Senior Software Engineer',
    rating: '5.0',
    quote: 'The weekly breakdown and practical labs made it easy to apply every concept straight to our production codebase.',
  },
  {
    author: 'Hina Siddiqui',
    role: 'Product Manager',
    rating: '4.9',
    quote: 'Clear structure, zero fluff, and realistic trade-offs. I finished the modules over two weekends and felt immediately sharper.',
  },
  {
    author: 'Omar Farooq',
    role: 'Full-Stack Developer',
    rating: '5.0',
    quote: 'Having concise lectures paired with concrete outcomes gave me the confidence to ship our new architecture on schedule.',
  },
];

export const TOPICS: TopicItem[] = [
  {
    id: 'ai-ml',
    label: 'AI & ML',
    icon: 'sparkles-outline',
    skills: ['Prompt Engineering', 'RAG Architecture', 'Agent Evaluation', 'System Design'],
  },
  {
    id: 'web-dev',
    label: 'Web Dev',
    icon: 'globe-outline',
    skills: ['State Management', 'Performance Tuning', 'URL State Sync', 'Testing'],
  },
  {
    id: 'data-science',
    label: 'Data Science',
    icon: 'analytics-outline',
    skills: ['Data Wrangling', 'Cohort Analysis', 'Forecasting', 'SQL'],
  },
  {
    id: 'ui-ux-design',
    label: 'UI/UX Design',
    icon: 'color-palette-outline',
    skills: ['Design Tokens', 'Typography', 'Accessibility', 'Prototyping'],
  },
  {
    id: 'business',
    label: 'Business',
    icon: 'briefcase-outline',
    skills: ['Pricing Strategy', 'Product Discovery', 'Metrics', 'GTM'],
  },
];

export const LEARN_NOW_COURSES: Course[] = [
  {
    id: 'applied-ai-agents',
    title: 'Applied AI Agents & LLM Systems',
    subtitle: 'Design, evaluate, and deploy production AI agents with tool calling, RAG pipelines, and guardrails.',
    category: 'AI & ML',
    subfield: 'Agentic Workflows',
    level: 'Intermediate',
    durationLabel: '8 weeks',
    instructor: 'Dr. Elena Rostova',
    provider: 'LearnNow · Agentic Workflows',
    rating: 4.9,
    reviewCountLabel: '4.9 (42,800 learners)',
    learners: 42800,
    price: 49,
    originalPrice: 129,
    updatedLabel: 'Added 1 October 2026',
    language: 'English',
    isBestSeller: true,
    isTrending: true,
    isCredential: true,
    createdAt: '2026-10-01',
    imageKey: 'ai',
    outcomes: [
      'Architect multi-step reasoning agents with structured outputs',
      'Build hybrid vector + keyword retrieval pipelines',
      'Benchmark latency, hallucinations, and token costs',
      'Ship observable AI APIs with automated evals',
    ],
    tools: ['TypeScript', 'OpenAI API', 'pgvector', 'LangGraph', 'Docker'],
    skills: ['Prompt Engineering', 'RAG Architecture', 'Agent Evaluation', 'System Design'],
    curriculum: [
      {
        week: 1,
        title: 'Foundations of Tool-Using Models (5h 20m, 6 lectures)',
        lessons: [
          { id: 'ai-d1', title: 'Day 1: Tokenization, context windows & deterministic decoding (50m)', durationSec: 3000, videoKey: 'ai-1', quizPassingScore: 70, quizTimeLimitSec: 60 },
          { id: 'ai-d2', title: 'Day 2: JSON schemas & strict function calling (65m)', durationSec: 3900, videoKey: 'ai-2', quizPassingScore: 70, quizTimeLimitSec: 60 },
          { id: 'ai-d3', title: 'Day 3: Error recovery & retry loops (55m)', durationSec: 3300, videoKey: 'ai-3', quizPassingScore: 70, quizTimeLimitSec: 60 },
        ],
      },
      {
        week: 2,
        title: 'Retrieval-Augmented Generation at Scale (6h 10m, 7 lectures)',
        lessons: [
          { id: 'ai-d4', title: 'Day 1: Chunking strategies & semantic embeddings (60m)', durationSec: 3600, videoKey: 'ai-4', quizPassingScore: 70, quizTimeLimitSec: 60 },
          { id: 'ai-d5', title: 'Day 2: Reranking & citation grounding (70m)', durationSec: 4200, videoKey: 'ai-5', quizPassingScore: 70, quizTimeLimitSec: 60 },
        ],
      },
    ],
  },
  {
    id: 'react-19-typescript',
    title: 'React 19 & Strict TypeScript Architecture',
    subtitle: 'Master scalable frontend engineering with TanStack Query, Zustand, URL-synced state, and code splitting.',
    category: 'Web Dev',
    subfield: 'Frontend Systems',
    level: 'Intermediate',
    durationLabel: '6 weeks',
    instructor: 'Marcus Vance',
    provider: 'LearnNow · Frontend Systems',
    rating: 4.8,
    reviewCountLabel: '4.8 (31,500 learners)',
    learners: 31500,
    price: 39,
    originalPrice: 99,
    updatedLabel: 'Added 15 September 2026',
    language: 'English',
    isBestSeller: true,
    isTrending: true,
    isCredential: true,
    createdAt: '2026-09-15',
    imageKey: 'react',
    outcomes: [
      'Model complex domain state with strict TypeScript generics',
      'Eliminate waterfalls using TanStack Query caching & prefetching',
      'Optimize bundle size with route-level lazy loading',
      'Build accessible UI primitives with Tailwind CSS',
    ],
    tools: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'Zustand'],
    skills: ['State Management', 'Performance Tuning', 'URL State Sync', 'Testing'],
    curriculum: [
      {
        week: 1,
        title: 'Type-Safe Data & Cache Layer (4h 40m, 5 lectures)',
        lessons: [
          { id: 'web-d1', title: 'Day 1: Query keys, staleTime & retry policies (55m)', durationSec: 3300, videoKey: 'web-1', quizPassingScore: 70, quizTimeLimitSec: 60 },
          { id: 'web-d2', title: 'Day 2: Infinite scroll & IntersectionObserver (65m)', durationSec: 3900, videoKey: 'web-2', quizPassingScore: 70, quizTimeLimitSec: 60 },
        ],
      },
    ],
  },
  {
    id: 'decision-intelligence-python',
    title: 'Decision Intelligence & Python Analytics',
    subtitle: 'Turn messy operational tables into executive dashboards, cohort metrics, and forecasting models.',
    category: 'Data Science',
    subfield: 'Applied Analytics',
    level: 'Beginner',
    durationLabel: '5 weeks',
    instructor: 'Dr. Tariq Mahmood',
    provider: 'LearnNow · Applied Analytics',
    rating: 4.7,
    reviewCountLabel: '4.7 (19,400 learners)',
    learners: 19400,
    price: 34,
    originalPrice: 89,
    updatedLabel: 'Added 5 November 2026',
    language: 'English',
    isTrending: true,
    isCertExam: true,
    createdAt: '2026-11-05',
    imageKey: 'data',
    outcomes: [
      'Clean and validate tabular datasets with reproducible pipelines',
      'Compute retention cohorts and unit economics accurately',
      'Communicate insights with clear visual storytelling',
    ],
    tools: ['Python', 'Pandas', 'SQL', 'DuckDB', 'Plotly'],
    skills: ['Data Wrangling', 'Cohort Analysis', 'Forecasting', 'SQL'],
    curriculum: [
      {
        week: 1,
        title: 'Exploratory Analysis & SQL Joins (4h 15m, 5 lectures)',
        lessons: [
          { id: 'ds-d1', title: 'Day 1: Window functions & deduplication (50m)', durationSec: 3000, videoKey: 'ds-1', quizPassingScore: 70, quizTimeLimitSec: 60 },
          { id: 'ds-d2', title: 'Day 2: Missingness & outlier diagnostics (60m)', durationSec: 3600, videoKey: 'ds-2', quizPassingScore: 70, quizTimeLimitSec: 60 },
        ],
      },
    ],
  },
  {
    id: 'design-systems-ui-craft',
    title: 'Design Systems & Accessible UI Craft',
    subtitle: 'Bridge Figma tokens and React components with WCAG contrast, fluid spacing, and motion choreography.',
    category: 'UI/UX Design',
    subfield: 'Product Design',
    level: 'Beginner',
    durationLabel: '4 weeks',
    instructor: 'Clara Lin',
    provider: 'LearnNow · Product Design',
    rating: 4.9,
    reviewCountLabel: '4.9 (22,900 learners)',
    learners: 22900,
    price: 44,
    originalPrice: 110,
    updatedLabel: 'Added 20 August 2026',
    language: 'English',
    isBestSeller: true,
    isCertExam: true,
    createdAt: '2026-08-20',
    imageKey: 'design',
    outcomes: [
      'Structure semantic design tokens for light and dark modes',
      'Design responsive grids with generous negative space',
      'Prototype micro-interactions with Framer Motion',
    ],
    tools: ['Figma', 'Tailwind CSS', 'Framer Motion', 'Storybook'],
    skills: ['Design Tokens', 'Typography', 'Accessibility', 'Prototyping'],
    curriculum: [
      {
        week: 1,
        title: 'Color, Contrast & Typography Scales (3h 50m, 4 lectures)',
        lessons: [
          { id: 'des-d1', title: 'Day 1: Semantic surface & accent tokens (45m)', durationSec: 2700, videoKey: 'des-1', quizPassingScore: 70, quizTimeLimitSec: 60 },
          { id: 'des-d2', title: 'Day 2: Modular type scales & line measure (50m)', durationSec: 3000, videoKey: 'des-2', quizPassingScore: 70, quizTimeLimitSec: 60 },
        ],
      },
    ],
  },
  {
    id: 'ai-product-strategy',
    title: 'AI Product Strategy & Monetization',
    subtitle: 'Validate AI workflows, price usage-based tiers, and measure real customer retention.',
    category: 'Business',
    subfield: 'Product Leadership',
    level: 'Beginner',
    durationLabel: '4 weeks',
    instructor: 'Nadia Patel',
    provider: 'LearnNow · Product Leadership',
    rating: 4.6,
    reviewCountLabel: '4.6 (14,200 learners)',
    learners: 14200,
    price: 29,
    originalPrice: 79,
    updatedLabel: 'Added 20 November 2026',
    language: 'English',
    isTrending: true,
    isCertExam: true,
    createdAt: '2026-11-20',
    imageKey: 'business',
    outcomes: [
      'Scope high-ROI automation use cases',
      'Model gross margins under variable inference costs',
      'Run structured discovery experiments',
    ],
    tools: ['Notion', 'Linear', 'Amplitude', 'Stripe'],
    skills: ['Pricing Strategy', 'Product Discovery', 'Metrics', 'GTM'],
    curriculum: [
      {
        week: 1,
        title: 'Finding Defensible AI Workflows (3h 20m, 4 lectures)',
        lessons: [
          { id: 'biz-d1', title: 'Day 1: User trust & human-in-the-loop UX (45m)', durationSec: 2700, videoKey: 'biz-1', quizPassingScore: 70, quizTimeLimitSec: 60 },
        ],
      },
    ],
  },
];

export function filterAndSortCourses(
  courses: Course[],
  opts: {
    query?: string;
    category?: string | null;
    skill?: string | null;
    maxPrice?: number | null;
    minRating?: number | null;
    sortBy?: SortOption;
  },
): Course[] {
  const q = opts.query?.trim().toLowerCase() ?? '';
  const list = courses.filter((c) => {
    if (opts.category && c.category !== opts.category) return false;
    if (opts.skill && !c.skills.some((s) => s.toLowerCase() === opts.skill!.toLowerCase())) return false;
    if (opts.maxPrice != null && c.price > opts.maxPrice) return false;
    if (opts.minRating != null && c.rating < opts.minRating) return false;
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.subtitle.toLowerCase().includes(q) ||
      c.instructor.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.skills.some((s) => s.toLowerCase().includes(q)) ||
      c.tools.some((t) => t.toLowerCase().includes(q))
    );
  });

  switch (opts.sortBy) {
    case 'newest':
      return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case 'price-asc':
      return [...list].sort((a, b) => a.price - b.price);
    case 'rating':
      return [...list].sort((a, b) => b.rating - a.rating);
    case 'popular':
    default:
      return [...list].sort((a, b) => b.learners - a.learners);
  }
}