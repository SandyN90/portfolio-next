interface TokenBucket {
  tokens: number;
  lastRefillAt: number;
}

export interface RateLimitOptions {
  maxTokens?: number;
  windowMs?: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const buckets = new Map<string, TokenBucket>();

/** In-memory token-bucket rate limiter keyed by client identifier. */
export function checkRateLimit(
  key: string,
  options: RateLimitOptions = {}
): RateLimitResult {
  const maxTokens = options.maxTokens ?? 5;
  const windowMs = options.windowMs ?? 60_000;
  const now = Date.now();
  const refillRatePerMs = maxTokens / windowMs;

  const existing = buckets.get(key);
  let tokens = maxTokens;
  let lastRefillAt = now;

  if (existing) {
    const elapsed = Math.max(0, now - existing.lastRefillAt);
    tokens = Math.min(maxTokens, existing.tokens + elapsed * refillRatePerMs);
    lastRefillAt = now;
  }

  if (tokens < 1) {
    const missingTokens = 1 - tokens;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil(missingTokens / refillRatePerMs / 1000)
    );
    buckets.set(key, { tokens, lastRefillAt });
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  const nextTokens = tokens - 1;
  buckets.set(key, { tokens: nextTokens, lastRefillAt });

  return {
    allowed: true,
    remaining: Math.floor(nextTokens),
    retryAfterSeconds: 0,
  };
}
