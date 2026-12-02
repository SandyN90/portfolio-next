'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import Transition from './Transition';

const RouteTransition = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div key={pathname} className="">
          <Transition />
        </motion.div>
      </AnimatePresence>
      {children}
    </>
  );
};

export default RouteTransition;
