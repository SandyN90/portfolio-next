'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiArrowDownTray, HiArrowRight, HiCommandLine } from 'react-icons/hi2';
import ParticlesContainer from '@/components/sections/ParticlesContainer';
import Avatar from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import ProjectsBtn from '@/components/ui/ProjectsBtn';
import { fadeIn } from '@/lib/variants';

const statusSnapshots = [
  {
    command: 'status --env=prod',
    output: 'online · Next.js 15 + TypeScript · p95 <100ms',
  },
  {
    command: 'focus --stack=systems',
    output: 'Distributed backends, MDX engines & interactive UI',
  },
  {
    command: 'availability --check',
    output: 'Open for senior full-stack & architecture roles',
  },
] as const;

/** Above-the-fold Hero section preserving the original portfolio layout with availability badge, CTAs, and terminal status card. */
const Hero = () => {
  const [statusIndex, setStatusIndex] = useState(0);
  const activeStatus = statusSnapshots[statusIndex] ?? statusSnapshots[0];

  const cycleStatus = () => {
    setStatusIndex((prev) => (prev + 1) % statusSnapshots.length);
  };

  return (
    <section className="relative min-h-full w-full overflow-hidden">
      <div className="relative z-10 w-full min-h-full bg-gradient-to-r from-primary/10 via-black/30">
        <div className="container mx-auto flex min-h-full flex-col justify-center pt-24 pb-24 text-center xl:pt-32 xl:pb-16 xl:text-left">
          <motion.div
            variants={fadeIn('down', 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mb-4 flex justify-center xl:justify-start"
          >
            <Badge
              variant="available"
              mono
              className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
            >
              Available for Hire
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeIn('down', 0.3)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h1"
          >
            Transforming Ideas <br /> Into{' '}
            <span className="text-accent">Digital Reality</span>
          </motion.h1>

          {/* subtitle */}
          <motion.p
            className="mx-auto mb-8 max-w-sm xl:mx-0 xl:mb-10 xl:max-w-xl"
            variants={fadeIn('down', 0.35)}
            initial="hidden"
            animate="show"
            exit="hidden"
          >
            Software engineer crafting resilient web systems, interactive user
            experiences, and clean full-stack architectures built for speed.
          </motion.p>

          {/* secondary CTAs + interactive terminal card */}
          <motion.div
            variants={fadeIn('down', 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mb-8 flex flex-wrap items-center justify-center gap-3 xl:justify-start"
          >
            <Link
              href="/work"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-brand px-5 text-sm font-medium text-white transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span>View Projects</span>
              <HiArrowRight className="h-4 w-4" />
            </Link>

            <a
              href="/resume.pdf"
              download="resume.pdf"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 text-sm font-medium text-white/90 backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <HiArrowDownTray className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          <motion.button
            type="button"
            onClick={cycleStatus}
            variants={fadeIn('down', 0.45)}
            initial="hidden"
            animate="show"
            exit="hidden"
            aria-label="Cycle interactive system status card"
            className="mx-auto mb-8 flex max-w-md flex-col gap-1 rounded-xl border border-white/15 bg-primary/80 px-4 py-3 text-left font-mono text-xs backdrop-blur-md transition-colors hover:border-accent/50 xl:mx-0"
          >
            <span className="flex items-center gap-2 text-white/50">
              <HiCommandLine className="h-3.5 w-3.5 text-accent" />
              <span>$ {activeStatus.command}</span>
            </span>
            <span className="text-emerald-300">{activeStatus.output}</span>
          </motion.button>

          {/* signature rotating CTA button */}
          <div className="relative flex justify-center xl:hidden">
            <ProjectsBtn />
          </div>
          <motion.div
            variants={fadeIn('down', 0.5)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="hidden justify-start xl:flex"
          >
            <ProjectsBtn />
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 right-0 h-full w-[1200px]">
        <div className="translate-z-0 absolute h-full w-full bg-none mix-blend-color-dodge xl:bg-explosion xl:bg-cover xl:bg-right xl:bg-no-repeat" />
        {/* particles */}
        <div className="pointer-events-auto h-full w-full">
          <ParticlesContainer />
        </div>
        {/* avatar img */}
        <motion.div
          variants={fadeIn('up', 0.5)}
          initial="hidden"
          animate="show"
          exit="hidden"
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="absolute -bottom-32 h-full max-h-[678px] w-full max-w-[737px] lg:bottom-0 lg:right-[8%]"
        >
          <Avatar />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
