'use client';

import { useReportWebVitals } from 'next/web-vitals';

/** Cookieless Core Web Vitals beacon reporter using Next.js useReportWebVitals. */
const WebVitalsReporter = () => {
  useReportWebVitals((metric) => {
    if (
      metric.name !== 'CLS' &&
      metric.name !== 'FCP' &&
      metric.name !== 'FID' &&
      metric.name !== 'INP' &&
      metric.name !== 'LCP' &&
      metric.name !== 'TTFB'
    ) {
      return;
    }

    const payload = JSON.stringify({
      id: metric.id,
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      path: window.location.pathname,
    });

    if (typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon('/api/vitals', blob);
    } else {
      void fetch('/api/vitals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      });
    }
  });

  return null;
};

export default WebVitalsReporter;
