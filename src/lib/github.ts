import { unstable_cache } from 'next/cache';

export interface GitHubPinnedRepo {
  name: string;
  description: string;
  url: string;
  stars: number;
  language: string;
}

export interface GitHubActivityItem {
  id: string;
  type: string;
  repo: string;
  createdAt: string;
}

export interface GitHubStats {
  username: string;
  source: 'graphql' | 'rest' | 'fallback';
  totalStars: number;
  contributionsLastYear: number;
  pinnedRepos: GitHubPinnedRepo[];
  recentActivity: GitHubActivityItem[];
  fetchedAt: string;
}

const DEFAULT_USERNAME = 'SandyN90';

function getFallbackStats(username: string): GitHubStats {
  return {
    username,
    source: 'fallback',
    totalStars: 0,
    contributionsLastYear: 0,
    pinnedRepos: [
      {
        name: 'portfolio-next',
        description:
          'Next.js 15 App Router developer portfolio with strict TypeScript, Shiki MDX pipeline, and Cmd+K palette.',
        url: `https://github.com/${username}/portfolio-next`,
        stars: 0,
        language: 'TypeScript',
      },
    ],
    recentActivity: [],
    fetchedAt: new Date().toISOString(),
  };
}

interface GraphQLPinnedNode {
  name: string;
  description: string | null;
  url: string;
  stargazerCount: number;
  primaryLanguage: { name: string } | null;
}

interface GraphQLResponse {
  data?: {
    user?: {
      pinnedItems?: { nodes?: GraphQLPinnedNode[] };
      contributionsCollection?: {
        contributionCalendar?: { totalContributions?: number };
      };
      repositories?: {
        nodes?: Array<{ stargazerCount: number }>;
      };
    };
  };
}

async function fetchViaGraphQL(
  username: string,
  token: string
): Promise<GitHubStats | null> {
  const query = `
    query ($login: String!) {
      user(login: $login) {
        pinnedItems(first: 4, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name
              description
              url
              stargazerCount
              primaryLanguage { name }
            }
          }
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
          }
        }
        repositories(first: 20, ownerAffiliations: OWNER, isFork: false) {
          nodes {
            stargazerCount
          }
        }
      }
    }
  `;

  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'esportfolio-telemetry',
    },
    body: JSON.stringify({ query, variables: { login: username } }),
    signal: AbortSignal.timeout(4000),
  });

  if (!response.ok) return null;

  const json = (await response.json()) as GraphQLResponse;
  const user = json.data?.user;
  if (!user) return null;

  const pinnedRepos: GitHubPinnedRepo[] = (user.pinnedItems?.nodes ?? []).map(
    (repo) => ({
      name: repo.name,
      description: repo.description ?? 'Open-source repository.',
      url: repo.url,
      stars: repo.stargazerCount,
      language: repo.primaryLanguage?.name ?? 'TypeScript',
    })
  );

  const totalStars = (user.repositories?.nodes ?? []).reduce(
    (sum, r) => sum + r.stargazerCount,
    0
  );

  return {
    username,
    source: 'graphql',
    totalStars,
    contributionsLastYear:
      user.contributionsCollection?.contributionCalendar?.totalContributions ??
      0,
    pinnedRepos:
      pinnedRepos.length > 0
        ? pinnedRepos
        : getFallbackStats(username).pinnedRepos,
    recentActivity: [],
    fetchedAt: new Date().toISOString(),
  };
}

interface RestRepo {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  fork: boolean;
}

interface RestEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
}

async function fetchViaRest(username: string): Promise<GitHubStats | null> {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'esportfolio-telemetry',
  };

  const [reposRes, eventsRes] = await Promise.all([
    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`,
      { headers, signal: AbortSignal.timeout(4000) }
    ),
    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=5`,
      { headers, signal: AbortSignal.timeout(4000) }
    ),
  ]);

  if (!reposRes.ok) return null;

  const repos = (await reposRes.json()) as RestRepo[];
  const ownRepos = repos.filter((r) => !r.fork).slice(0, 4);
  const events = eventsRes.ok ? ((await eventsRes.json()) as RestEvent[]) : [];

  const pinnedRepos: GitHubPinnedRepo[] = ownRepos.map((repo) => ({
    name: repo.name,
    description: repo.description ?? 'Repository on GitHub.',
    url: repo.html_url,
    stars: repo.stargazers_count,
    language: repo.language ?? 'TypeScript',
  }));

  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);

  return {
    username,
    source: 'rest',
    totalStars,
    contributionsLastYear: events.length,
    pinnedRepos:
      pinnedRepos.length > 0
        ? pinnedRepos
        : getFallbackStats(username).pinnedRepos,
    recentActivity: events.slice(0, 4).map((ev) => ({
      id: ev.id,
      type: ev.type,
      repo: ev.repo.name,
      createdAt: ev.created_at,
    })),
    fetchedAt: new Date().toISOString(),
  };
}

async function loadGitHubStatsUncached(): Promise<GitHubStats> {
  const username = process.env.GITHUB_USERNAME?.trim() || DEFAULT_USERNAME;
  const token = process.env.GITHUB_TOKEN?.trim();

  try {
    if (token) {
      const graphqlStats = await fetchViaGraphQL(username, token);
      if (graphqlStats) return graphqlStats;
    }

    const restStats = await fetchViaRest(username);
    if (restStats) return restStats;
  } catch {
    // Graceful fallback when offline or rate-limited
  }

  return getFallbackStats(username);
}

/** Cached GitHub repository & contribution telemetry (revalidated every 1 hour). */
export const getGitHubStats = unstable_cache(
  loadGitHubStatsUncached,
  ['github-stats'],
  {
    revalidate: 3600,
    tags: ['github-stats'],
  }
);
