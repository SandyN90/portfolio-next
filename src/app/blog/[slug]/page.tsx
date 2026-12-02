import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HiArrowLeft } from 'react-icons/hi2';
import TableOfContents from '@/components/sections/TableOfContents';
import { Badge } from '@/components/ui/Badge';
import { ClapButton } from '@/components/ui/ClapButton';
import {
  compileMdxContent,
  getAllBlogPosts,
  getBlogPostBySlug,
} from '@/lib/mdx';
import { buildPageMetadata } from '@/lib/seo';

interface BlogPostParams {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostParams): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return { title: 'Post Not Found' };
  }
  return buildPageMetadata({
    title: post.frontmatter.title,
    description: post.frontmatter.summary,
    path: `/blog/${slug}`,
    type: 'article',
    publishedTime: post.frontmatter.publishedAt,
    tags: post.frontmatter.tags,
  });
}

export default async function BlogPostPage({ params }: BlogPostParams) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { content } = await compileMdxContent(post.content);
  const { frontmatter, readingTimeText, toc } = post;

  return (
    <div className="h-full overflow-y-auto overflow-x-hidden bg-primary/70 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-accent/40">
      <div className="container mx-auto max-w-6xl pt-24 pb-28 xl:pt-28">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs text-white/65 transition-colors hover:text-accent"
        >
          <HiArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Blog</span>
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <article className="lg:col-span-8">
            <header className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-white/60">
                <span>{frontmatter.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{readingTimeText}</span>
              </div>

              <h1 className="mt-3 text-3xl font-bold leading-tight text-white md:text-4xl">
                {frontmatter.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-white/75">
                {frontmatter.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {frontmatter.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="accent"
                    mono
                    className="border-indigo-500/30 bg-indigo-500/10 text-indigo-300"
                  >
                    #{tag}
                  </Badge>
                ))}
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

            <div className="mt-10 space-y-6 text-white/80 [&_h2]:mt-10 [&_h2]:scroll-mt-24 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-white [&_h3]:mt-6 [&_h3]:scroll-mt-24 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white [&_li]:text-white/75 [&_p]:text-white/75 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
              {content}
            </div>

            <div className="mt-10 border-t border-white/10 pt-6">
              <ClapButton slug={`blog:${slug}`} />
            </div>
          </article>

          <div className="lg:col-span-4">
            <TableOfContents headings={toc} />
          </div>
        </div>
      </div>
    </div>
  );
}
