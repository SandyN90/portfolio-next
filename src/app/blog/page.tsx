import type { Metadata } from 'next';
import BlogList from '@/components/sections/BlogList';
import { getAllBlogPosts } from '@/lib/mdx';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'Technical Blog',
    description:
      'Engineering notes on Next.js App Router, distributed rate limiting, MDX pipelines, and frontend performance.',
    path: '/blog',
  });
}

export default async function BlogPage() {
  const posts = await getAllBlogPosts();
  const serializedPosts = posts.map((post) => ({
    slug: post.slug,
    frontmatter: post.frontmatter,
    readingTimeText: post.readingTimeText,
  }));

  return (
    <div className="h-full overflow-y-auto overflow-x-hidden bg-primary/60 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-accent/40">
      <section className="container mx-auto pt-24 pb-28 xl:pt-28">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Engineering Notes
          </p>
          <h1 className="h2 mt-2">
            Technical <span className="text-accent">Blog</span>
          </h1>
          <p className="max-w-xl text-sm text-white/70">
            Architecture notes, distributed systems deep dives, and frontend
            performance write-ups.
          </p>
        </div>

        <BlogList posts={serializedPosts} />
      </section>
    </div>
  );
}
