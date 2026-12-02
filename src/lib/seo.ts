import type { Metadata } from 'next';

export const SITE_NAME = 'esportfolio';
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'https://esportfolio.dev';
export const DEFAULT_DESCRIPTION =
  'Software developer portfolio showcasing distributed systems case studies, engineering notes, and full-stack architecture.';

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  tags?: string[];
}

/** Builds consistent Next.js Metadata with canonical URL, OpenGraph, and Twitter card fields. */
export function buildPageMetadata({
  title,
  description,
  path,
  type = 'website',
  publishedTime,
  tags,
}: PageMetadataInput): Metadata {
  const url = `${SITE_URL}${path === '/' ? '' : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(tags && tags.length > 0 ? { tags } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
