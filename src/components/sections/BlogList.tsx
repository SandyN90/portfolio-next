'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { HiArrowUpRight, HiMagnifyingGlass } from 'react-icons/hi2';
import { Badge } from '@/components/ui/Badge';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import type { BlogFrontmatter } from '@/lib/mdx';

export interface BlogListItem {
  slug: string;
  frontmatter: BlogFrontmatter;
  readingTimeText: string;
}

export interface BlogListProps {
  posts: BlogListItem[];
}

/** Client-side searchable and tag-filterable engineering blog index. */
const BlogList = ({ posts }: BlogListProps) => {
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string>('all');

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    for (const post of posts) {
      for (const tag of post.frontmatter.tags) {
        tagSet.add(tag);
      }
    }
    return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag =
        activeTag === 'all' || post.frontmatter.tags.includes(activeTag);
      if (!matchesTag) return false;

      if (!normalizedQuery) return true;
      const haystack = [
        post.frontmatter.title,
        post.frontmatter.summary,
        ...post.frontmatter.tags,
        ...post.frontmatter.techStack,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [posts, query, activeTag]);

  return (
    <div className="space-y-8">
      {/* Search + Tag Filters */}
      <div className="space-y-4">
        <div className="relative max-w-xl">
          <HiMagnifyingGlass
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles by title, topic, or stack..."
            aria-label="Search blog articles"
            className="h-11 w-full rounded-xl border border-white/15 bg-white/5 pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:border-accent/60 focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>

        <div
          role="group"
          aria-label="Filter articles by tag"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setActiveTag('all')}
            className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
              activeTag === 'all'
                ? 'border-accent bg-accent text-white'
                : 'border-white/15 bg-white/5 text-white/70 hover:border-white/30 hover:text-white'
            }`}
          >
            all ({posts.length})
          </button>
          {allTags.map((tag) => {
            const active = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                  active
                    ? 'border-accent bg-accent text-white'
                    : 'border-white/15 bg-white/5 text-white/70 hover:border-white/30 hover:text-white'
                }`}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-xl border border-white/15 bg-white/5 p-8 text-center text-sm text-white/65">
          No articles matched &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredPosts.map((post) => (
            <Card
              key={post.slug}
              className="group flex h-full flex-col justify-between border-white/10 bg-primary/70 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-white/50">
                  <span>{post.frontmatter.publishedAt}</span>
                  <span>{post.readingTimeText}</span>
                </div>
                <CardTitle className="mt-1 text-xl text-white transition-colors group-hover:text-accent">
                  <Link href={`/blog/${post.slug}`}>
                    {post.frontmatter.title}
                  </Link>
                </CardTitle>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {post.frontmatter.summary}
                </p>
              </CardHeader>

              <CardContent>
                <div className="flex flex-wrap gap-1.5">
                  {post.frontmatter.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="accent"
                      mono
                      className="border-indigo-500/30 bg-indigo-500/10 text-indigo-300"
                    >
                      #{tag}
                    </Badge>
                  ))}
                  {post.frontmatter.techStack.map((tech) => (
                    <Badge
                      key={tech}
                      mono
                      className="border-white/15 bg-white/5 text-white/75"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="border-white/10 pt-4 text-xs">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 font-medium text-accent transition-colors hover:text-white"
                >
                  <span>Read Article</span>
                  <HiArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogList;
