import type { IconType } from 'react-icons';
import { FaReact } from 'react-icons/fa';
import {
  SiAmazonaws,
  SiClickhouse,
  SiCloudflare,
  SiDocker,
  SiFramer,
  SiGithubactions,
  SiGo,
  SiGraphql,
  SiLinux,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si';

export type TimelineCategory = 'work' | 'education';

export interface TimelineEntry {
  id: string;
  type: TimelineCategory;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  impactBullets: string[];
  stack: string[];
}

export interface TechItem {
  name: string;
  detail: string;
  icon: IconType;
}

export interface TechCategory {
  id: 'frontend' | 'backend' | 'databases' | 'devops';
  title: string;
  description: string;
  items: TechItem[];
}

export interface PhilosophyPrinciple {
  title: string;
  description: string;
}

export interface OpenSourceContribution {
  repo: string;
  role: string;
  summary: string;
  language: string;
  url: string;
}

export const experienceTimeline: TimelineEntry[] = [
  {
    id: 'senior-fullstack-xyz',
    type: 'work',
    role: 'Senior Full-Stack Engineer & UI/UX Architect',
    organization: 'XYZ Company',
    period: '2021 — Present',
    location: 'Remote',
    summary:
      'Leading frontend platform architecture, real-time incident command tooling, and design-system engineering.',
    impactBullets: [
      'Architected multi-tenant WebSocket event fanout sustaining 10k+ concurrent sessions with <100ms p95 delivery.',
      'Led migration from legacy React pages to strict TypeScript + Next.js App Router, reducing client JS payload by 32%.',
      'Established automated accessibility & Lighthouse CI gates maintaining 98+ scores across core product routes.',
    ],
    stack: ['Next.js', 'TypeScript', 'React', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'fullstack-abc-agency',
    type: 'work',
    role: 'Web Developer',
    organization: 'ABC Agency',
    period: '2018 — 2021',
    location: 'Los Angeles, CA',
    summary:
      'Built high-conversion marketing platforms, interactive data visualizations, and edge-cached APIs for enterprise clients.',
    impactBullets: [
      'Delivered 12+ responsive production web apps with zero-CLS typography and automated OpenGraph previews.',
      'Implemented Cloudflare Workers rate limiting and edge caching, cutting origin load by 65% during traffic spikes.',
    ],
    stack: ['TypeScript', 'Node.js', 'Tailwind CSS', 'Cloudflare', 'GraphQL'],
  },
  {
    id: 'swe-intern-def',
    type: 'work',
    role: 'Software Engineering Intern',
    organization: 'DEF Corporation',
    period: '2017 — 2018',
    location: 'Los Angeles, CA',
    summary:
      'Contributed to internal telemetry dashboards, REST integrations, and automated regression test suites.',
    impactBullets: [
      'Built internal log-inspection views and automated smoke scripts reducing release verification time by 40%.',
    ],
    stack: ['JavaScript', 'React', 'Docker', 'Linux'],
  },
  {
    id: 'edu-abc-university',
    type: 'education',
    role: 'B.S. in Web Development & Computer Science',
    organization: 'ABC University',
    period: '2013 — 2017',
    location: 'Los Angeles, CA',
    summary:
      'Focused on distributed systems, human-computer interaction, and web standards.',
    impactBullets: [
      'Capstone project: real-time collaborative code review workspace built with WebSockets and operational transforms.',
    ],
    stack: ['Systems', 'Algorithms', 'Databases', 'HCI'],
  },
  {
    id: 'edu-av-technical',
    type: 'education',
    role: 'Computer Science Diploma & Certified Graphic Designer',
    organization: 'AV Technical Institute / ABC Institute',
    period: '2011 — 2013',
    location: 'Los Angeles, CA',
    summary:
      'Foundational training in software engineering, typography, visual hierarchy, and interactive media.',
    impactBullets: [
      'Completed honours coursework in UI layout systems, color theory, and relational database modeling.',
    ],
    stack: ['UI/UX', 'Typography', 'SQL'],
  },
];

export const techStackCategories: TechCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description:
      'Accessible interfaces, motion systems, and strict UI architecture.',
    items: [
      { name: 'Next.js 15', detail: 'App Router & RSC', icon: SiNextdotjs },
      { name: 'React 18', detail: 'Concurrent UI', icon: FaReact },
      { name: 'TypeScript', detail: 'Strict Mode', icon: SiTypescript },
      { name: 'Tailwind CSS', detail: 'Design Tokens', icon: SiTailwindcss },
      { name: 'Framer Motion', detail: 'Page Transitions', icon: SiFramer },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Distributed Systems',
    description: 'Low-latency APIs, edge workers, and real-time event streams.',
    items: [
      { name: 'Node.js', detail: 'Serverless & APIs', icon: SiNodedotjs },
      { name: 'Go', detail: 'High-Throughput Services', icon: SiGo },
      { name: 'GraphQL', detail: 'Typed Schemas', icon: SiGraphql },
      { name: 'Edge Workers', detail: 'Global Compute', icon: SiCloudflare },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Caching',
    description:
      'Durable relational storage, Pub/Sub fanout, and OLAP telemetry.',
    items: [
      { name: 'PostgreSQL', detail: 'RLS & Indexing', icon: SiPostgresql },
      { name: 'Redis', detail: 'Rate Limits & Pub/Sub', icon: SiRedis },
      { name: 'ClickHouse', detail: 'Trace Analytics', icon: SiClickhouse },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Cloud',
    description: 'Automated CI gates, containers, and global edge delivery.',
    items: [
      { name: 'Docker', detail: 'Reproducible Builds', icon: SiDocker },
      {
        name: 'GitHub Actions',
        detail: 'CI/CD Pipelines',
        icon: SiGithubactions,
      },
      { name: 'Vercel', detail: 'Preview & Edge', icon: SiVercel },
      { name: 'AWS & Linux', detail: 'Cloud Infra', icon: SiAmazonaws },
      { name: 'Linux', detail: 'Runtime Ops', icon: SiLinux },
    ],
  },
];

export const engineeringPhilosophy: PhilosophyPrinciple[] = [
  {
    title: 'Correctness Before Cleverness',
    description:
      'Strict TypeScript types, Zod boundary validation, and explicit failure handling prevent entire classes of production incidents.',
  },
  {
    title: 'Latency Is a Feature',
    description:
      'Prefer Server Components, static generation, and edge caching so pages load instantaneously without sacrificing interactivity.',
  },
  {
    title: 'Craft in Details',
    description:
      'Keyboard-first accessibility, zero-CLS typography, and purposeful motion turn technical tools into products engineers enjoy using.',
  },
];

export const openSourceContributions: OpenSourceContribution[] = [
  {
    repo: 'SandyN90/portfolio-next',
    role: 'Creator & Maintainer',
    summary:
      'Next.js 15 App Router portfolio architecture with strict TypeScript, Shiki MDX pipeline, and Cmd+K command palette.',
    language: 'TypeScript',
    url: 'https://github.com/SandyN90/portfolio-next',
  },
  {
    repo: 'edgeflow-rate-limiter',
    role: 'Author',
    summary:
      'Atomic Redis Lua sliding-window limiter middleware for edge runtimes with sub-5ms overhead.',
    language: 'TypeScript / Go',
    url: 'https://github.com/SandyN90/portfolio-next',
  },
  {
    repo: 'nexus-otel-viewer',
    role: 'Contributor',
    summary:
      'High-density OpenTelemetry waterfall trace visualizer built for large microservice fanouts.',
    language: 'React / TypeScript',
    url: 'https://github.com/SandyN90/portfolio-next',
  },
];
