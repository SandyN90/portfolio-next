import BlogList from '@/components/sections/BlogList';
import { getAllBlogPosts } from '@/lib/mdx';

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
