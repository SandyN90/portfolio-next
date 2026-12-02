import { HiArrowUpRight, HiCodeBracket } from 'react-icons/hi2';
import AboutHighlights from '@/components/sections/AboutHighlights';
import ExperienceTimeline from '@/components/sections/ExperienceTimeline';
import TechStack from '@/components/sections/TechStack';
import { Badge } from '@/components/ui/Badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import {
  engineeringPhilosophy,
  openSourceContributions,
} from '@/data/experience';

const About = () => {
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

            <Card className="border-white/15 bg-white/5 text-white dark:border-slate-800 dark:bg-slate-950/75">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="flex items-center gap-2 text-base text-white">
                    <HiCodeBracket className="h-4 w-4 text-accent" />
                    <span>Open-Source Contributions</span>
                  </CardTitle>
                  <Badge variant="accent" mono>
                    Active
                  </Badge>
                </div>
                <CardDescription className="text-xs text-white/60">
                  Selected repositories and infrastructure tooling.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {openSourceContributions.map((item) => (
                  <a
                    key={item.repo}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-lg border border-white/10 bg-white/5 p-3 transition-colors hover:border-accent/50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-white">
                        {item.repo}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-accent">
                        {item.language}
                        <HiArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-white/65">{item.summary}</p>
                  </a>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <TechStack />
      <ExperienceTimeline />
    </div>
  );
};

export default About;
