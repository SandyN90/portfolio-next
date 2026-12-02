import { ImageResponse } from 'next/og';
import { getBlogPostBySlug } from '@/lib/mdx';

export const alt = 'Engineering Blog Article Preview';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function BlogOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  const title = post?.frontmatter.title ?? 'Engineering Notes';
  const summary =
    post?.frontmatter.summary ??
    'Architecture notes and engineering deep dives.';
  const reading = post?.readingTimeText ?? 'Technical Article';

  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#131424',
        backgroundImage:
          'radial-gradient(circle at 20% 80%, rgba(79, 70, 229, 0.28), transparent 50%)',
        padding: '64px',
        color: '#F8FAFC',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 22,
          color: '#818CF8',
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
        }}
      >
        <span>Engineering Blog</span>
        <span style={{ color: '#94A3B8' }}>{reading}</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.15 }}>
          {title}
        </div>
        <div style={{ fontSize: 24, color: '#94A3B8', maxWidth: 960 }}>
          {summary}
        </div>
      </div>

      <div style={{ display: 'flex', fontSize: 22, color: '#CBD5E1' }}>
        <span>esportfolio</span>
        <span style={{ color: '#F13024' }}>.</span>
      </div>
    </div>,
    { ...size }
  );
}
