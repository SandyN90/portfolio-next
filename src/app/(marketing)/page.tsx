import type { Metadata } from 'next';
import ExperienceTimeline from '@/components/sections/ExperienceTimeline';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import Hero from '@/components/sections/Hero';
import TechStack from '@/components/sections/TechStack';
import { getFeaturedProjects } from '@/lib/mdx';
import { buildPageMetadata, DEFAULT_DESCRIPTION } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'Home',
    description: DEFAULT_DESCRIPTION,
    path: '/',
  });
}

export default async function Home() {
  const featuredProjects = await getFeaturedProjects();

  return (
    <div className="h-full overflow-y-auto overflow-x-hidden bg-primary/60 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-accent/40">
      <Hero />
      <FeaturedProjects projects={featuredProjects} />
      <TechStack />
      <ExperienceTimeline />
    </div>
  );
}
