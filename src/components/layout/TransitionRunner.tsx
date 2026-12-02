'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Transition from './Transition';

const TransitionRunner = ({ routeKey }: { routeKey: string | null }) => {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={routeKey} className="">
        <Transition />
      </motion.div>
    </AnimatePresence>
  );
};

export default TransitionRunner;
