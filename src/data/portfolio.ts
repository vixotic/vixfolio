export type CursorMode = 'default' | 'link' | 'project' | 'trail' | 'invert' | 'hidden'

export type SectionTheme = 'graphite' | 'ink' | 'mint' | 'warm'

export const profile = {
  name: 'Bikram Kumar Jena',
  handle: 'vixotic',
  title: 'Full Stack Engineer | React | NestJS | AI Systems',
  location: 'Bhubaneswar, Odisha',
  email: 'bikramjena2024@gmail.com',
  phone: '+91 76089 87746',
  resumeHref: '/bikram-kumar-jena-resume.pdf',
  intro:
    'I build production healthcare platforms, AI-assisted workflows, and performance-heavy frontend systems that stay fast under real operational load.',
  statement:
    'Production frontend work is not just screens. It is latency, state, data volume, workflow pressure, and the discipline to keep all of that readable.',
}

export const socialLinks = [
  {
    label: 'GitHub',
    type: 'github',
    href: 'https://github.com/vixotic',
  },
  {
    label: 'Work GitHub',
    type: 'github',
    href: 'https://github.com/BikramJena24',
  },
  {
    label: 'LinkedIn',
    type: 'linkedin',
    href: 'https://www.linkedin.com/in/bikram-kumar-jena/',
  },
  {
    label: 'LeetCode',
    type: 'leetcode',
    href: 'https://leetcode.com/u/vixoticdev/',
  },
]

export const sections = [
  {
    id: 'top',
    label: 'Intro',
    theme: 'graphite',
    cursorMode: 'trail',
    accentColor: '#60f2d5',
  },
  {
    id: 'narrative',
    label: 'Systems',
    theme: 'ink',
    cursorMode: 'default',
    accentColor: '#d9ff61',
  },
  {
    id: 'work',
    label: 'Work',
    theme: 'graphite',
    cursorMode: 'project',
    accentColor: '#ff8f62',
  },
  {
    id: 'experience',
    label: 'Experience',
    theme: 'warm',
    cursorMode: 'default',
    accentColor: '#f5f1e8',
  },
  {
    id: 'skills',
    label: 'Skills',
    theme: 'ink',
    cursorMode: 'default',
    accentColor: '#60f2d5',
  },
  {
    id: 'focus',
    label: 'Focus',
    theme: 'mint',
    cursorMode: 'default',
    accentColor: '#d9ff61',
  },
  {
    id: 'contact',
    label: 'Contact',
    theme: 'graphite',
    cursorMode: 'trail',
    accentColor: '#60f2d5',
  },
] satisfies Array<{
  id: string
  label: string
  theme: SectionTheme
  cursorMode: CursorMode
  accentColor: string
}>

export const narrativePillars = [
  {
    label: 'Healthcare SaaS',
    detail: 'HMIS, EMR, billing, IP workflows, LMS, multilingual systems, and role-heavy operational flows.',
  },
  {
    label: 'Real-time dashboards',
    detail: 'Configurable doctor dashboards with drag, resize, charting, WebSockets, and live operational insight.',
  },
  {
    label: 'AI workflows',
    detail: 'Transcription, clinical summarization, diarization, EMR mapping, and internal AI showcase platforms.',
  },
  {
    label: 'Frontend performance',
    detail: 'Virtualized records, worker-backed document generation, IndexedDB caching, and state optimization.',
  },
]

export const metrics = [
  {
    value: '85%',
    countTo: 85,
    suffix: '%',
    label: 'faster PDF generation',
    detail: 'Reduced 80-page PDF generation from 30 seconds to 5 seconds.',
  },
  {
    value: '95%',
    countTo: 95,
    suffix: '%',
    label: 'lower translation API usage',
    detail: 'Built page-level caching, IndexedDB persistence, and worker-based processing.',
  },
  {
    value: '90K+',
    countTo: 90,
    suffix: 'K+',
    label: 'healthcare records optimized',
    detail: 'Used virtualization, IndexedDB caching, and role-aware prefetching.',
  },
  {
    value: '200+',
    countTo: 200,
    suffix: '+',
    label: 'billing enhancements',
    detail: 'Delivered production billing improvements across hospital workflows.',
  },
]

export const caseStudies = [
  {
    name: 'Augastam HMIS',
    type: 'Production healthcare platform',
    problem: 'Hospital operations need billing, EMR, IP, LMS, dashboard, and multilingual flows to stay reliable at production scale.',
    role: 'Owned core billing workflows and contributed across EMR, IP workflows, LMS, multilingual systems, and doctor dashboards.',
    impact: 'Delivered 200+ enhancements across invoicing, payment processing, workflow automation, and operational billing paths.',
    stack: ['React', 'Redux Toolkit', 'NestJS', 'MongoDB', 'i18next'],
    href: 'https://augastam.com',
  },
  {
    name: 'Doctor Dashboard Platform',
    type: 'Configurable real-time dashboard',
    problem: 'Doctors and operations teams needed configurable dashboards instead of static reports and delayed updates.',
    role: 'Architected drag-and-drop widgets, resize support, 4 widget categories, 9 chart visualizations, timeline comparisons, and WebSocket updates.',
    impact: 'Reduced workflow latency from 10-20 seconds to near-instant updates through event-driven state and frontend optimization.',
    stack: ['React Grid Layout', 'WebSockets', 'NestJS', 'MongoDB'],
  },
  {
    name: 'Squmed AI',
    type: 'AI-assisted healthcare workflows',
    problem: 'Clinical workflows needed AI assistance without losing alignment with EMR records and hospital processes.',
    role: 'Built transcription, clinical summarization, speaker diarization, automated record mapping, and workflow automation.',
    impact: 'Connected Whisper and LLM workflows into healthcare-specific pipelines for practical internal use cases.',
    stack: ['Whisper', 'Llama', 'Groq', 'Mistral', 'NestJS'],
    href: 'https://squmed.squbix.com',
  },
  {
    name: 'Squmed AI Showcase',
    type: 'Internal AI capability platform',
    problem: 'Teams needed a focused way to demonstrate healthcare automation, transcription, summarization, EMR mapping, and intelligent workflow capability.',
    role: 'Architected and delivered an AI showcase platform powered by Groq, Grok, Llama, Mistral, and production healthcare context.',
    impact: 'Created a working demonstration surface for AI-assisted healthcare workflows and internal platform alignment.',
    stack: ['React', 'NestJS', 'Groq', 'Grok', 'Llama', 'Mistral'],
    href: 'https://squmedai.squbix.com',
  },
  {
    name: 'BookCompass',
    type: 'Reading decision engine',
    problem: 'Readers need recommendations that understand context, taste, abandonment patterns, and explainable fit.',
    role: 'Designed the product architecture around reader identity, anti-DNF logic, behavior tracking, and explainable ranking.',
    impact: 'Built the foundation for a full-stack SaaS recommendation system with catalog enrichment and decision sessions.',
    stack: ['React', 'TypeScript', 'Vite', 'NestJS', 'MongoDB', 'Redis'],
    href: 'https://github.com/vixoticdev/bookcompass',
  },
  {
    name: 'Chalak Guru',
    type: 'Locomotive readiness assessment',
    problem: 'Field readiness decisions need dynamic evaluation instead of static questionnaires.',
    role: 'Built backend services, AI-assisted question curation, assessment logic, certificate generation, and quiz flows.',
    impact: 'Created pilot-specific assessment workflows for determining deployment eligibility before operations.',
    stack: ['React', 'NestJS', 'AI Workflows'],
    href: 'https://pragyalok.netlify.app',
  },
]

export const experience = [
  {
    company: 'Squbix Digital',
    location: 'Bhubaneswar, Odisha',
    dates: 'Feb 2024 - Present',
    progression: 'Software Developer -> Deputy Manager (SD-2)',
    summary:
      'Promoted within 14 months through technical ownership and delivery across multiple production healthcare and AI platforms.',
    systems: [
      'Augastam HMIS billing, EMR, IP workflows, LMS, multilingual systems, and dashboards',
      'Configurable Doctor Dashboard platform with real-time operational insight',
      'Squmed AI workflows for transcription, summarization, diarization, and EMR mapping',
      'Chalak Guru assessment logic, AI question curation, and certificate generation',
    ],
    impact: [
      'Reduced PDF generation time by 85% using jsPDF, IndexedDB, Redux Toolkit, Web Workers, and Redis-backed caching.',
      'Reduced translation API usage by 95% and improved multilingual page loads from 30 seconds to 4 seconds.',
      'Optimized workflows handling 90,000+ healthcare records with virtualization and prefetching strategies.',
      'Developed 50+ configurable healthcare workflows deployed across live hospital environments.',
    ],
  },
]

export const skillGroups = [
  {
    label: 'Frontend Systems',
    items: ['React', 'Vite', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'React Virtualized'],
  },
  {
    label: 'Backend/API',
    items: ['Node.js', 'NestJS', 'REST APIs', 'WebSockets', 'Go'],
  },
  {
    label: 'Data & Caching',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'IndexedDB'],
  },
  {
    label: 'AI & LLMs',
    items: ['Whisper', 'Llama', 'Groq', 'Grok', 'Mistral'],
  },
  {
    label: 'Cloud & DevOps',
    items: ['Docker', 'Nginx', 'Oracle Cloud', 'AWS', 'GitHub Actions'],
  },
]

export const currentFocus = [
  {
    label: 'Recommendation instincts',
    detail:
      'I spend spare cycles experimenting with recommendation models: taste, context, ranking, and the small signals that make a suggestion feel personal.',
  },
  {
    label: 'Problem rituals',
    detail:
      'I keep returning to LeetCode because problem solving clears the head. It sharpens pattern recognition without needing a product brief.',
  },
  {
    label: 'Playable sketches',
    detail:
      'Pixel-art experiments and Godot games keep interaction design physical: timing, feedback, constraints, and the feel of tiny systems.',
  },
  {
    label: 'Art, books, philosophy',
    detail:
      'Painting gives me composition. Thousands of books, novels, manga, and fanfiction give me worlds, motives, and philosophical edges to think with.',
  },
]
