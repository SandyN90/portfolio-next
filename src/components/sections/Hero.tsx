'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { HiArrowDownTray, HiArrowRight, HiCommandLine } from 'react-icons/hi2';
import Avatar from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import ProjectsBtn from '@/components/ui/ProjectsBtn';
import { TypewriterText } from '@/components/ui/TypewriterText';

const HERO_PHRASES = [
  'Digital Reality',
  'Enterprise Apps',
  'Modular UI Systems',
  'Smart Integrations',
  'Dynamic Workflows',
  'Automated Services',
] as const;

const ParticlesContainer = dynamic(
  () => import('@/components/sections/ParticlesContainer'),
  { ssr: false }
);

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
  const [showParticles, setShowParticles] = useState(false);
  const activeStatus = statusSnapshots[statusIndex] ?? statusSnapshots[0];

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setShowParticles(true), {
        timeout: 1500,
      });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setShowParticles(true), 800);
    return () => window.clearTimeout(timer);
  }, []);

  const cycleStatus = () => {
    setStatusIndex((prev) => (prev + 1) % statusSnapshots.length);
  };

  return (
    <section className="relative min-h-full w-full overflow-hidden">
      <div className="relative z-10 w-full min-h-full bg-gradient-to-r from-primary/10 via-black/30">
        <div className="container mx-auto flex min-h-full flex-col justify-center pt-24 pb-24 text-center xl:pt-32 xl:pb-16 xl:text-left">
          <div className="mb-4 flex justify-center xl:justify-start">
            <Badge
              variant="available"
              mono
              className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
            >
              Available for Hire
            </Badge>
          </div>

          <h1 className="h1">
            Transforming Ideas <br /> Into{' '}
            <TypewriterText words={HERO_PHRASES} className="text-accent" />
          </h1>

          {/* subtitle */}
          <p className="mx-auto mb-8 max-w-sm xl:mx-0 xl:mb-10 xl:max-w-xl">
            Software engineer crafting resilient web systems, interactive user
            experiences, and clean full-stack architectures built for speed.
          </p>

          {/* secondary CTAs + interactive terminal card */}
          <div className="mb-8 flex flex-wrap items-center justify-center gap-3 xl:justify-start">
            <Link
              href="/work"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-brand px-5 text-sm font-medium text-white transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span>View Projects</span>
              <HiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href="/resume.pdf"
              download="resume.pdf"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 text-sm font-medium text-white/90 backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <HiArrowDownTray className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <button
            type="button"
            onClick={cycleStatus}
            title="Click to cycle interactive system status"
            className="mx-auto mb-8 flex max-w-md flex-col gap-1 rounded-xl border border-white/15 bg-primary/80 px-4 py-3 text-left font-mono text-xs backdrop-blur-md transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 xl:mx-0"
          >
            <span className="flex items-center gap-2 text-white/75">
              <HiCommandLine
                className="h-3.5 w-3.5 text-accent"
                aria-hidden="true"
              />
              <span>$ {activeStatus.command}</span>
            </span>
            <span className="text-emerald-300">{activeStatus.output}</span>
          </button>

          {/* signature rotating CTA button */}
          <div className="relative flex justify-center xl:hidden">
            <ProjectsBtn />
          </div>
          <div className="hidden justify-start xl:flex">
            <ProjectsBtn />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 right-0 h-full w-[1200px]">
        <Image
          src="/bg-explosion.png"
          alt=""
          fill
          sizes="1200px"
          quality={70}
          className="translate-z-0 hidden object-cover object-right mix-blend-color-dodge xl:block"
        />
        {/* particles */}
        {showParticles ? (
          <div className="pointer-events-auto h-full w-full">
            <ParticlesContainer />
          </div>
        ) : null}
        {/* avatar img */}
        <div className="absolute -bottom-32 h-full max-h-[678px] w-full max-w-[737px] lg:bottom-0 lg:right-[8%]">
          <Avatar />
        </div>
      </div>
    </section>
  );
};

export default Hero;
