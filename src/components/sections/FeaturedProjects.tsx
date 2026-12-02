import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi2';
import type { ContentEntry, ProjectFrontmatter } from '@/lib/mdx';
import { ProjectCard } from '@/components/ui/ProjectCard';

export interface FeaturedProjectsProps {
  projects: ContentEntry<ProjectFrontmatter>[];
}

/** Asymmetric Bento showcase grid rendering top featured MDX case studies. */
const FeaturedProjects = ({ projects }: FeaturedProjectsProps) => {
  const featuredList = projects.slice(0, 4);

  return (
    <section
      id="featured-projects"
      className="relative z-10 border-t border-white/10 bg-primary/80 py-16 pb-28 xl:py-20"
    >
      <div className="container mx-auto">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Selected Engineering Work
            </p>
            <h2 className="h2 mb-0 mt-2">
              Featured <span className="text-accent">Case Studies</span>
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs text-white/70 transition-colors hover:text-accent"
          >
            <span>All Projects</span>
            <HiArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {featuredList.length === 0 ? (
          <p className="text-sm text-white/60">
            No featured projects published yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredList.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                featuredSpan={index === 0 && featuredList.length >= 3}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProjects;
