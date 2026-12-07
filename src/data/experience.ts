import { Experience } from '../types';

export const experiences: Experience[] = [
  {
    id: '0',
    company: 'IBM',
    role: 'AI/ML',
    logo: '/images/logos/ibm.png',
    startDate: '',
    endDate: 'Present',
    description: 'Incoming Summer 2026 at Silicon Valley Labs- Research engineering on watsonx, working on post-training and inference optimization on large speech models.',
    technologies: ['Python', 'PyTorch', 'watsonx', 'Speech Models', 'Inference Optimization'],
  },
  {
    id: '1',
    company: 'Downtobid (YC S19)',
    role: 'Software Engineer',
    logo: '/images/logos/downtobid.png',
    startDate: 'September 2025',
    endDate: 'March 2026',
    description: 'Building Graph RAG chatbot for semantic search across construction plan blocks.',
    technologies: ['TypeScript', 'Next.js', 'PostgreSQL', 'pgvector', 'Supabase', 'Graph RAG', 'GPT-4'],
  },
];
