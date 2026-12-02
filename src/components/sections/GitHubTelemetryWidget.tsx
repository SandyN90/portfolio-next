'use client';

import { useQuery } from '@tanstack/react-query';
import {
  HiArrowPath,
  HiArrowUpRight,
  HiCodeBracket,
  HiStar,
} from 'react-icons/hi2';
import { Badge } from '@/components/ui/Badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import type { GitHubStats } from '@/lib/github';

export interface GitHubTelemetryWidgetProps {
  initialStats: GitHubStats;
}

/** Displays cached GitHub repositories, star counts, and recent activity via TanStack Query. */
const GitHubTelemetryWidget = ({
  initialStats,
}: GitHubTelemetryWidgetProps) => {
  const { data, isFetching, refetch } = useQuery<GitHubStats>({
    queryKey: ['github-stats'],
    queryFn: async () => {
      const res = await fetch('/api/github-stats');
      if (!res.ok) {
        throw new Error('Failed to refresh GitHub telemetry');
      }
      return (await res.json()) as GitHubStats;
    },
    initialData: initialStats,
    staleTime: 3_600_000,
  });

  return (
    <Card className="border-white/15 bg-white/5 text-white dark:border-slate-800 dark:bg-slate-950/75">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base text-white">
            <HiCodeBracket className="h-4 w-4 text-accent" />
            <span>GitHub Telemetry (@{data.username})</span>
          </CardTitle>

          <div className="flex items-center gap-2">
            <Badge variant="accent" mono>
              {data.totalStars} stars
            </Badge>
            <button
              type="button"
              onClick={() => void refetch()}
              disabled={isFetching}
              aria-label="Refresh GitHub telemetry"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/75 transition-colors hover:border-accent/60 hover:text-accent disabled:opacity-50"
            >
              <HiArrowPath
                className={`h-3.5 w-3.5 ${isFetching ? 'animate-spin' : ''}`}
              />
            </button>
          </div>
        </div>
        <CardDescription className="font-mono text-xs text-white/55">
          {data.contributionsLastYear > 0
            ? `${data.contributionsLastYear} recent contributions · source: ${data.source}`
            : `Cached snapshot · source: ${data.source}`}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-3">
        {data.pinnedRepos.map((repo) => (
          <a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="block rounded-lg border border-white/10 bg-white/5 p-3 transition-colors hover:border-accent/50"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-white">
                {repo.name}
              </span>
              <div className="flex items-center gap-3 font-mono text-[11px] text-white/70">
                <span className="inline-flex items-center gap-1 text-amber-300">
                  <HiStar className="h-3 w-3" />
                  {repo.stars}
                </span>
                <span className="inline-flex items-center gap-1 text-accent">
                  {repo.language}
                  <HiArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </div>
            <p className="mt-1 text-xs text-white/65">{repo.description}</p>
          </a>
        ))}

        {data.recentActivity.length > 0 ? (
          <div className="border-t border-white/10 pt-3">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-white/50">
              Recent Activity
            </p>
            <ul className="space-y-1 font-mono text-xs text-white/70">
              {data.recentActivity.map((item) => (
                <li key={item.id} className="truncate">
                  <span className="text-accent">{item.type}</span> · {item.repo}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
};

export default GitHubTelemetryWidget;
