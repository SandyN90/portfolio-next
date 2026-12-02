'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';

const TransitionRunner = dynamic(() => import('./TransitionRunner'), {
  ssr: false,
});

const RouteTransition = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const initialPathRef = useRef(pathname);
  const [enableMotion, setEnableMotion] = useState(false);

  useEffect(() => {
    if (pathname !== initialPathRef.current) {
      setEnableMotion(true);
    }
  }, [pathname]);

  return (
    <>
      {enableMotion ? <TransitionRunner routeKey={pathname} /> : null}
      {children}
    </>
  );
};

export default RouteTransition;
