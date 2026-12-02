import fs from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import * as runtime from 'react/jsx-runtime';
import { evaluate, type EvaluateOptions } from '@mdx-js/mdx';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import rehypePrettyCode, {
  type Options as PrettyCodeOptions,
} from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import { z } from 'zod';
import { mdxComponents, type MdxComponentMap } from '@/components/mdx';

export const CONTENT_ROOT = path.join(process.cwd(), 'content');

export const projectFrontmatterSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  techStack: z.array(z.string().min(1)).min(1),
  metrics: z.array(z.string().min(1)).default([]),
  githubUrl: z.string().url().optional(),
  liveUrl: z.string().url().optional(),
  featured: z.boolean().default(false),
  role: z.string().optional(),
  timeline: z.string().optional(),
});

export const blogFrontmatterSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  techStack: z.array(z.string().min(1)).default([]),
  tags: z.array(z.string().min(1)).default([]),
  metrics: z.array(z.string().min(1)).default([]),
  githubUrl: z.string().url().optional(),
  liveUrl: z.string().url().optional(),
  featured: z.boolean().default(false),
});

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;
export type BlogFrontmatter = z.infer<typeof blogFrontmatterSchema>;

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3 | 4;
}

export interface ContentEntry<TFrontmatter> {
  slug: string;
  frontmatter: TFrontmatter;
  content: string;
  readingTimeText: string;
  readingTimeMinutes: number;
  toc: TocHeading[];
}

const prettyCodeOptions: PrettyCodeOptions = {
  theme: {
    dark: 'github-dark',
    light: 'github-light',
  },
  keepBackground: false,
};

function stripMarkdownInline(raw: string): string {
  return raw
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[*_~]/g, '')
    .trim();
}

function slugifyHeading(text: string, seen: Map<string, number>): string {
  const base = text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
  const count = seen.get(base) ?? 0;
  seen.set(base, count + 1);
  return count === 0 ? base : `${base}-${count}`;
}

/** Extracts h2–h4 headings outside fenced code blocks with deterministic GitHub-style slug IDs. */
export function extractTableOfContents(source: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const seen = new Map<string, number>();
  let inCodeFence = false;

  for (const line of source.split('\n')) {
    const trimmed = line.trim();
    if (trimmed.startsWith('```') || trimmed.startsWith('~~~')) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = /^(#{2,4})\s+(.+)$/.exec(trimmed);
    if (!match) continue;

    const hashes = match[1];
    const rawTitle = match[2];
    if (!hashes || !rawTitle) continue;

    const level = hashes.length as 2 | 3 | 4;
    const text = stripMarkdownInline(rawTitle.replace(/\s+#*$/, ''));
    if (!text) continue;

    headings.push({
      id: slugifyHeading(text, seen),
      text,
      level,
    });
  }

  return headings;
}

async function readMdxFile<T>(
  collection: 'projects' | 'blog',
  slug: string,
  schema: z.ZodType<T>
): Promise<ContentEntry<T> | null> {
  const filePath = path.join(CONTENT_ROOT, collection, `${slug}.mdx`);
  let raw: string;
  try {
    raw = await fs.readFile(filePath, 'utf8');
  } catch {
    return null;
  }

  const parsed = matter(raw);
  const frontmatter = schema.parse(parsed.data);
  const stats = readingTime(parsed.content);

  return {
    slug,
    frontmatter,
    content: parsed.content,
    readingTimeText: stats.text,
    readingTimeMinutes: Math.max(1, Math.ceil(stats.minutes)),
    toc: extractTableOfContents(parsed.content),
  };
}

async function listCollectionSlugs(
  collection: 'projects' | 'blog'
): Promise<string[]> {
  const dir = path.join(CONTENT_ROOT, collection);
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && entry.name.endsWith('.mdx'))
      .map((entry) => entry.name.replace(/\.mdx$/, ''));
  } catch {
    return [];
  }
}

export async function getProjectBySlug(
  slug: string
): Promise<ContentEntry<ProjectFrontmatter> | null> {
  return readMdxFile('projects', slug, projectFrontmatterSchema);
}

export async function getAllProjects(): Promise<
  ContentEntry<ProjectFrontmatter>[]
> {
  const slugs = await listCollectionSlugs('projects');
  const entries = await Promise.all(
    slugs.map((slug) => getProjectBySlug(slug))
  );
  return entries
    .filter(
      (entry): entry is ContentEntry<ProjectFrontmatter> => entry !== null
    )
    .sort((a, b) =>
      b.frontmatter.publishedAt.localeCompare(a.frontmatter.publishedAt)
    );
}

export async function getFeaturedProjects(): Promise<
  ContentEntry<ProjectFrontmatter>[]
> {
  const all = await getAllProjects();
  return all.filter((project) => project.frontmatter.featured);
}

export async function getBlogPostBySlug(
  slug: string
): Promise<ContentEntry<BlogFrontmatter> | null> {
  return readMdxFile('blog', slug, blogFrontmatterSchema);
}

export async function getAllBlogPosts(): Promise<
  ContentEntry<BlogFrontmatter>[]
> {
  const slugs = await listCollectionSlugs('blog');
  const entries = await Promise.all(
    slugs.map((slug) => getBlogPostBySlug(slug))
  );
  return entries
    .filter((entry): entry is ContentEntry<BlogFrontmatter> => entry !== null)
    .sort((a, b) =>
      b.frontmatter.publishedAt.localeCompare(a.frontmatter.publishedAt)
    );
}

/** Compiles MDX source with remark-gfm, rehype-slug, and Shiki-backed rehype-pretty-code. */
export async function compileMdxContent(
  source: string,
  extraComponents: MdxComponentMap = {}
) {
  const { default: MdxContent } = await evaluate(source, {
    ...(runtime as Pick<EvaluateOptions, 'Fragment' | 'jsx' | 'jsxs'>),
    development: false,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug, [rehypePrettyCode, prettyCodeOptions]],
  });

  return {
    content: createElement(MdxContent, {
      components: {
        ...mdxComponents,
        ...extraComponents,
      },
    }),
  };
}
