import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'esportfolio — Software Developer Portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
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
          'radial-gradient(circle at 85% 20%, rgba(241, 48, 36, 0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(79, 70, 229, 0.25), transparent 50%)',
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
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '-0.02em',
          }}
        >
          <span>esportfolio</span>
          <span style={{ color: '#F13024' }}>.</span>
        </div>
        <span
          style={{
            fontSize: 18,
            color: '#34D399',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            borderRadius: 9999,
            padding: '8px 18px',
          }}
        >
          Available for Hire
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
          }}
        >
          Transforming Ideas Into Digital Reality
        </div>
        <div style={{ fontSize: 26, color: '#94A3B8', maxWidth: 920 }}>
          Distributed systems case studies, interactive developer tooling, and
          high-performance Next.js engineering.
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 16,
          fontSize: 20,
          color: '#CBD5E1',
        }}
      >
        <span>Next.js 15</span>
        <span>·</span>
        <span>TypeScript</span>
        <span>·</span>
        <span>Distributed Systems</span>
      </div>
    </div>,
    { ...size }
  );
}
