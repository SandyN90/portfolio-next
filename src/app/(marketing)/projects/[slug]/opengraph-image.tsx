import { ImageResponse } from 'next/og';
import { getProjectBySlug } from '@/lib/mdx';

export const alt = 'Project Case Study Preview';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  const title = project?.frontmatter.title ?? 'Project Case Study';
  const summary =
    project?.frontmatter.summary ??
    'System architecture and engineering deep dive.';
  const techStack = project?.frontmatter.techStack.slice(0, 4) ?? [];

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
          'radial-gradient(circle at 85% 20%, rgba(241, 48, 36, 0.22), transparent 45%)',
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
          color: '#F13024',
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
        }}
      >
        <span>Case Study</span>
        <span style={{ color: '#94A3B8' }}>esportfolio</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.15 }}>
          {title}
        </div>
        <div style={{ fontSize: 24, color: '#94A3B8', maxWidth: 960 }}>
          {summary}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {techStack.map((tech) => (
          <span
            key={tech}
            style={{
              fontSize: 18,
              color: '#E2E8F0',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 9999,
              padding: '6px 16px',
            }}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>,
    { ...size }
  );
}
