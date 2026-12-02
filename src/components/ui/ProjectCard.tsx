import Link from 'next/link';
import { HiArrowUpRight, HiCodeBracket } from 'react-icons/hi2';
import type { ContentEntry, ProjectFrontmatter } from '@/lib/mdx';
import { Badge } from './Badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './Card';

export interface ProjectCardProps {
  project: ContentEntry<ProjectFrontmatter>;
  featuredSpan?: boolean;
}

/** Reusable Bento showcase card displaying project summary, metrics, tech badges, and external/case-study links. */
export const ProjectCard = ({
  project,
  featuredSpan = false,
}: ProjectCardProps) => {
  const { slug, frontmatter, readingTimeText } = project;

  return (
    <Card
      className={`group flex h-full flex-col justify-between border-white/10 bg-primary/70 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 ${
        featuredSpan ? 'md:col-span-2' : ''
      }`.trim()}
    >
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs text-white/70">
            {frontmatter.role ? <span>{frontmatter.role}</span> : null}
            {frontmatter.role && frontmatter.timeline ? (
              <span aria-hidden="true">·</span>
            ) : null}
            {frontmatter.timeline ? <span>{frontmatter.timeline}</span> : null}
          </div>
          <span className="font-mono text-xs text-white/70">
            {readingTimeText}
          </span>
        </div>

        <CardTitle className="mt-1 text-xl text-white transition-colors group-hover:text-accent">
          <Link href={`/projects/${slug}`} className="focus:outline-none">
            {frontmatter.title}
          </Link>
        </CardTitle>

        <p className="mt-2 text-sm leading-relaxed text-white/65">
          {frontmatter.summary}
        </p>
      </CardHeader>

      <CardContent className="space-y-4">
        {frontmatter.metrics.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {frontmatter.metrics.map((metric) => (
              <Badge
                key={metric}
                variant="highlight"
                mono
                className="border-amber-500/30 bg-amber-500/10 text-amber-300"
              >
                {metric}
              </Badge>
            ))}
          </div>
        ) : null}

        <div className="flex flex-wrap gap-1.5">
          {frontmatter.techStack.map((tech) => (
            <Badge
              key={tech}
              mono
              className="border-white/15 bg-white/5 text-white/80"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="justify-between border-white/10 pt-4 text-xs">
        <Link
          href={`/projects/${slug}`}
          className="inline-flex items-center gap-1 font-medium text-accent transition-colors hover:text-white"
        >
          <span>Read Case Study</span>
          <HiArrowUpRight className="h-3.5 w-3.5" />
        </Link>

        <div className="flex items-center gap-3 font-mono">
          {frontmatter.githubUrl ? (
            <a
              href={frontmatter.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-white/75 transition-colors hover:text-white"
            >
              <HiCodeBracket className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          ) : null}
          {frontmatter.liveUrl ? (
            <a
              href={frontmatter.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-white/75 transition-colors hover:text-white"
            >
              <span>Live</span>
              <HiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </CardFooter>
    </Card>
  );
};
