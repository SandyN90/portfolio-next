import type { Metadata } from 'next';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { getAllProjects } from '@/lib/mdx';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'Projects & Case Studies',
    description:
      'Selected full-stack and distributed systems case studies with architecture breakdowns and measurable outcomes.',
    path: '/work',
  });
}

export default async function Work() {
  const projects = await getAllProjects();

  return (
    <div className="h-full overflow-y-auto overflow-x-hidden bg-primary/60 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-accent/40">
      <section className="container mx-auto pt-24 pb-28 xl:pt-28">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Case Studies & Architecture
          </p>
          <h1 className="h2 mt-2">
            My <span className="text-accent">Work</span>
          </h1>
          <p className="max-w-xl text-sm text-white/70">
            Deep dives into distributed systems, edge infrastructure, and
            full-stack product engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featuredSpan={index === 0 && projects.length >= 3}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
