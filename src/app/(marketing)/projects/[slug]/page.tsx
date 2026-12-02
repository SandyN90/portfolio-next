import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HiArrowLeft, HiArrowUpRight, HiCodeBracket } from 'react-icons/hi2';
import { Badge } from '@/components/ui/Badge';
import { ClapButton } from '@/components/ui/ClapButton';
import { compileMdxContent, getAllProjects, getProjectBySlug } from '@/lib/mdx';
import { buildPageMetadata } from '@/lib/seo';

interface ProjectPageParams {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageParams): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: 'Project Not Found' };
  }
  return buildPageMetadata({
    title: project.frontmatter.title,
    description: project.frontmatter.summary,
    path: `/projects/${slug}`,
    type: 'article',
    publishedTime: project.frontmatter.publishedAt,
    tags: project.frontmatter.techStack,
  });
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageParams) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { content } = await compileMdxContent(project.content);
  const { frontmatter, readingTimeText } = project;

  return (
    <div className="h-full overflow-y-auto overflow-x-hidden bg-primary/70 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-accent/40">
      <article className="container mx-auto max-w-4xl pt-24 pb-28 xl:pt-28">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-mono text-xs text-white/65 transition-colors hover:text-accent"
        >
          <HiArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Projects</span>
        </Link>

        {/* Header Ribbon */}
        <header className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-white/60">
            <div className="flex flex-wrap items-center gap-2">
              {frontmatter.role ? (
                <span className="text-accent">{frontmatter.role}</span>
              ) : null}
              {frontmatter.role && frontmatter.timeline ? (
                <span aria-hidden="true">·</span>
              ) : null}
              {frontmatter.timeline ? (
                <span>{frontmatter.timeline}</span>
              ) : null}
              <span aria-hidden="true">·</span>
              <span>{frontmatter.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{readingTimeText}</span>
            </div>

            <div className="flex items-center gap-3">
              {frontmatter.githubUrl ? (
                <a
                  href={frontmatter.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-white/80 transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <HiCodeBracket className="h-3.5 w-3.5" />
                  <span>Repository</span>
                </a>
              ) : null}
              {frontmatter.liveUrl ? (
                <a
                  href={frontmatter.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-brand px-2.5 py-1 text-white transition-colors hover:bg-brand-hover"
                >
                  <span>Live Demo</span>
                  <HiArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </div>

          <h1 className="mt-4 text-3xl font-bold leading-tight text-white md:text-4xl">
            {frontmatter.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-white/75">
            {frontmatter.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {frontmatter.techStack.map((tech) => (
              <Badge
                key={tech}
                mono
                className="border-white/15 bg-white/5 text-white/85"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </header>

        {/* MDX Case Study Body */}
        <div className="mt-10 space-y-6 text-white/80 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-white [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white [&_li]:text-white/75 [&_p]:text-white/75 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          {content}
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <ClapButton slug={`project:${slug}`} />
        </div>
      </article>
    </div>
  );
}
