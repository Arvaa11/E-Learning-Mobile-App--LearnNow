import type { Course } from '../types'

// Same sample courses as the website.
const COURSES: Course[] = [
  {
    id: 'ai-agents-101',
    title: 'Applied AI Agents & LLM Systems',
    category: 'AI & ML',
    subfield: 'Agentic Workflows',
    instructor: 'Dr. Elena Rostova',
    rating: 4.9,
    learners: 42800,
    price: 49,
    originalPrice: 129,
    isBestSeller: true,
    isTrending: true,
    duration: '8 Weeks',
    level: 'Intermediate',
    createdAt: '2026-10-01',
    description:
      'Design, evaluate, and deploy production AI agents with tool calling, RAG pipelines, and guardrails.',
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
        title: 'Foundations of Tool-Using Models',
        totalTime: '5h 20m',
        lectures: 6,
        days: [
          { day: 'Day 1', topic: 'Tokenization, context windows & deterministic decoding', duration: '50m' },
          { day: 'Day 2', topic: 'JSON schemas & strict function calling', duration: '65m' },
          { day: 'Day 3', topic: 'Error recovery & retry loops', duration: '55m' },
        ],
      },
      {
        week: 2,
        title: 'Retrieval-Augmented Generation at Scale',
        totalTime: '6h 10m',
        lectures: 7,
        days: [
          { day: 'Day 1', topic: 'Chunking strategies & semantic embeddings', duration: '60m' },
          { day: 'Day 2', topic: 'Reranking & citation grounding', duration: '70m' },
        ],
      },
    ],
  },
  {
    id: 'react-ts-arch',
    title: 'React 19 & Strict TypeScript Architecture',
    category: 'Web Dev',
    subfield: 'Frontend Systems',
    instructor: 'Marcus Vance',
    rating: 4.8,
    learners: 31500,
    price: 39,
    originalPrice: 99,
    isBestSeller: true,
    isTrending: true,
    duration: '6 Weeks',
    level: 'Intermediate',
    createdAt: '2026-09-15',
    description:
      'Master scalable frontend engineering with TanStack Query, Zustand, URL-synced state, and code splitting.',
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
        title: 'Type-Safe Data & Cache Layer',
        totalTime: '4h 40m',
        lectures: 5,
        days: [
          { day: 'Day 1', topic: 'Query keys, staleTime & retry policies', duration: '55m' },
          { day: 'Day 2', topic: 'Infinite scroll & IntersectionObserver', duration: '65m' },
        ],
      },
    ],
  },
  {
    id: 'data-analytics-py',
    title: 'Decision Intelligence & Python Analytics',
    category: 'Data Science',
    subfield: 'Applied Analytics',
    instructor: 'Dr. Tariq Mahmood',
    rating: 4.7,
    learners: 19400,
    price: 34,
    originalPrice: 89,
    isBestSeller: false,
    isTrending: true,
    duration: '5 Weeks',
    level: 'Beginner',
    createdAt: '2026-11-05',
    description:
      'Turn messy operational tables into executive dashboards, cohort metrics, and forecasting models.',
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
        title: 'Exploratory Analysis & SQL Joins',
        totalTime: '4h 15m',
        lectures: 5,
        days: [
          { day: 'Day 1', topic: 'Window functions & deduplication', duration: '50m' },
          { day: 'Day 2', topic: 'Missingness & outlier diagnostics', duration: '60m' },
        ],
      },
    ],
  },
  {
    id: 'design-systems-figma',
    title: 'Design Systems & Accessible UI Craft',
    category: 'UI/UX Design',
    subfield: 'Product Design',
    instructor: 'Clara Lin',
    rating: 4.9,
    learners: 22900,
    price: 44,
    originalPrice: 110,
    isBestSeller: true,
    isTrending: false,
    duration: '4 Weeks',
    level: 'Beginner',
    createdAt: '2026-08-20',
    description:
      'Bridge Figma tokens and React components with WCAG contrast, fluid spacing, and motion choreography.',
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
        title: 'Color, Contrast & Typography Scales',
        totalTime: '3h 50m',
        lectures: 4,
        days: [
          { day: 'Day 1', topic: 'Semantic surface & accent tokens', duration: '45m' },
          { day: 'Day 2', topic: 'Modular type scales & line measure', duration: '50m' },
        ],
      },
    ],
  },
  {
    id: 'ai-product-strategy',
    title: 'AI Product Strategy & Monetization',
    category: 'Business',
    subfield: 'Product Leadership',
    instructor: 'Nadia Patel',
    rating: 4.6,
    learners: 14200,
    price: 29,
    originalPrice: 79,
    isBestSeller: false,
    isTrending: true,
    duration: '4 Weeks',
    level: 'Beginner',
    createdAt: '2026-11-20',
    description:
      'Validate AI workflows, price usage-based tiers, and measure real customer retention.',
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
        title: 'Finding Defensible AI Workflows',
        totalTime: '3h 20m',
        lectures: 4,
        days: [
          { day: 'Day 1', topic: 'User trust & human-in-the-loop UX', duration: '45m' },
        ],
      },
    ],
  },
];

export async function fetchCourses(): Promise<Course[]> {
  return COURSES
}
