import {
  SiReact, SiTypescript, SiTailwindcss, SiNextdotjs,
  SiNodedotjs, SiPython, SiPostgresql, SiMongodb,
  SiDocker, SiGit, SiFigma, SiVercel,
} from 'react-icons/si';
import { FaCode } from 'react-icons/fa';
import type { IconType } from 'react-icons';

export const profile = {
  name: 'Aria Vance',
  greeting: "Hello, I'm",
  roles: ['Software Engineer', 'Frontend Developer', 'Problem Solver', 'CSE Student'],
  intro:
    'Computer Science & Engineering student engineering futuristic software products. I blend design sensibility with systems thinking to ship interfaces that feel inevitable.',
  location: 'Cambridge, MA',
  email: 'aria.vance@protonmail.com',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    facebook: 'https://facebook.com',
  },
};

export type SkillCategory = {
  title: string;
  icon: IconType;
  accent: string;
  skills: { name: string; icon: IconType }[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    icon: SiReact,
    accent: '#06B6D4',
    skills: [
      { name: 'React', icon: SiReact },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Tailwind', icon: SiTailwindcss },
      { name: 'Next.js', icon: SiNextdotjs },
    ],
  },
  {
    title: 'Backend',
    icon: SiNodedotjs,
    accent: '#14F195',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Python', icon: SiPython },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
    ],
  },
  {
    title: 'Programming',
    icon: FaCode,
    accent: '#8B5CF6',
    skills: [
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Python', icon: SiPython },
      { name: 'C++', icon: FaCode },
      { name: 'Java', icon: FaCode },
    ],
  },
  {
    title: 'Database',
    icon: SiPostgresql,
    accent: '#06B6D4',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Redis', icon: SiMongodb },
      { name: 'Supabase', icon: SiVercel },
    ],
  },
  {
    title: 'Tools',
    icon: SiGit,
    accent: '#14F195',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'Docker', icon: SiDocker },
      { name: 'Figma', icon: SiFigma },
      { name: 'Vercel', icon: SiVercel },
    ],
  },
];

export type Project = {
  title: string;
  category: 'Web' | 'AI' | 'Systems';
  description: string;
  tags: string[];
  image: string;
  link: string;
};

export const projects: Project[] = [
  {
    title: 'Neural Canvas',
    category: 'AI',
    description:
      'A real-time generative AI workspace where designers prompt, sketch, and iterate alongside a diffusion co-pilot. Built for sub-100ms perceived latency.',
    tags: ['React', 'WebGL', 'Python', 'FastAPI'],
    image: 'https://images.pexels.com/photos/8849295/pexels-photo-8849295.jpeg?auto=compress&cs=tinysrgb&w=1200',
    link: '#',
  },
  {
    title: 'Orbit Ledger',
    category: 'Web',
    description:
      'A double-entry finance platform with live multi-currency reconciliation, role-based access, and a keyboard-first command palette for power users.',
    tags: ['Next.js', 'PostgreSQL', 'Prisma', 'tRPC'],
    image: 'https://images.pexels.com/photos/5340580/pexels-photo-5340580.jpeg?auto=compress&cs=tinysrgb&w=1200',
    link: '#',
  },
  {
    title: 'Pulse Kernel',
    category: 'Systems',
    description:
      'A lightweight task scheduler with a custom priority queue and telemetry dashboard, visualizing context switches in real time.',
    tags: ['C++', 'React', 'WebSocket', 'Docker'],
    image: 'https://images.pexels.com/photos/1036641/pexels-photo-1036641.jpeg?auto=compress&cs=tinysrgb&w=1200',
    link: '#',
  },
  {
    title: 'Lumen Docs',
    category: 'Web',
    description:
      'A collaborative markdown editor with CRDT sync, AI summarization, and a plugin runtime that lets teams extend the editor safely.',
    tags: ['TypeScript', 'CRDT', 'Supabase', 'Edge'],
    image: 'https://images.pexels.com/photos/669454/pexels-photo-669454.jpeg?auto=compress&cs=tinysrgb&w=1200',
    link: '#',
  },
  {
    title: 'Aether Index',
    category: 'AI',
    description:
      'Semantic search over personal knowledge bases with hybrid retrieval, reranking, and a citation graph you can traverse visually.',
    tags: ['Python', 'pgvector', 'React', 'FastAPI'],
    image: 'https://images.pexels.com/photos/8438918/pexels-photo-8438918.jpeg?auto=compress&cs=tinysrgb&w=1200',
    link: '#',
  },
  {
    title: 'Verge Runtime',
    category: 'Systems',
    description:
      'A sandboxed execution environment for untrusted code with resource quotas, streaming logs, and a one-click deploy pipeline.',
    tags: ['Rust', 'Docker', 'gRPC', 'React'],
    image: 'https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg?auto=compress&cs=tinysrgb&w=1200',
    link: '#',
  },
];

export type EducationItem = {
  year: string;
  title: string;
  place: string;
  detail: string;
};

export const education: EducationItem[] = [
  {
    year: '2022 — 2026',
    title: 'B.S. Computer Science & Engineering',
    place: 'Massachusetts Institute of Technology',
    detail:
      'Focus on systems, human-computer interaction, and applied machine learning. GPA 3.9/4.0. Teaching assistant for Algorithms & Data Structures.',
  },
  {
    year: '2024',
    title: 'Exchange Semester',
    place: 'ETH Zürich',
    detail:
      'Selected for a semester exchange in the Systems Group, working on distributed protocols and formal verification.',
  },
  {
    year: '2021',
    title: 'Secondary Education',
    place: 'Phillips Exeter Academy',
    detail:
      'Graduated with honors; founded the student competitive programming club and led it to a state-level finals berth.',
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  image: string;
};

export const certificates: Certificate[] = [
  {
    title: 'AWS Cloud Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2024',
    image: 'https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Professional Frontend Developer',
    issuer: 'Meta',
    date: '2023',
    image: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI',
    date: '2023',
    image: 'https://images.pexels.com/photos/18069882/pexels-photo-18069882.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export type Achievement = {
  value: number;
  suffix: string;
  label: string;
  icon: IconType;
};

export const achievements: Achievement[] = [
  { value: 32, suffix: '+', label: 'Projects Shipped', icon: FaCode },
  { value: 18, suffix: '', label: 'Hackathons Joined', icon: SiReact },
  { value: 9, suffix: 'K', label: 'GitHub Stars', icon: SiGit },
  { value: 7, suffix: '', label: 'Awards Won', icon: SiVercel },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certs' },
  { id: 'achievements', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
];
