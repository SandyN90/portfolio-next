import type { Metadata } from 'next';
import AboutHighlights from '@/components/sections/AboutHighlights';
import ExperienceTimeline from '@/components/sections/ExperienceTimeline';
import GitHubTelemetryWidget from '@/components/sections/GitHubTelemetryWidget';
import TechStack from '@/components/sections/TechStack';
import { engineeringPhilosophy } from '@/data/experience';
import { getGitHubStats } from '@/lib/github';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'About & Engineering Stack',
    description:
      'Engineering philosophy, open-source contributions, core technology matrix, and career timeline.',
    path: '/about',
  });
}

export default async function About() {
  const githubStats = await getGitHubStats();

  return (
    <div className="h-full overflow-y-auto overflow-x-hidden bg-primary/60 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-accent/40">
      <section className="container mx-auto pt-24 pb-14 xl:pt-28">
        <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:items-start">
          <div className="space-y-6 xl:col-span-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Engineering Background
              </p>
              <h1 className="h2 mt-2">
                Captivating <span className="text-accent">stories</span> birth
                resilient systems.
              </h1>
              <p className="max-w-xl text-sm text-white/70">
                Building production software across frontend architecture,
                distributed APIs, and interactive developer tooling with a focus
                on reliability and measurable performance.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-widest text-white/60">
                Engineering Philosophy
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {engineeringPhilosophy.map((principle) => (
                  <div
                    key={principle.title}
                    className="rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <h3 className="text-sm font-semibold text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/65">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 xl:col-span-6">
            <AboutHighlights />
            <GitHubTelemetryWidget initialStats={githubStats} />
          </div>
        </div>
      </section>

      <TechStack />
      <ExperienceTimeline />
    </div>
  );
}
