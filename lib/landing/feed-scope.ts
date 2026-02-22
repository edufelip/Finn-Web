export const LANDING_FEED_SCOPES = ['explore', 'following'] as const;

export type LandingFeedScope = (typeof LANDING_FEED_SCOPES)[number];

const DEFAULT_AUTHENTICATED_SCOPE: LandingFeedScope = 'following';
const DEFAULT_ANONYMOUS_SCOPE: LandingFeedScope = 'explore';

function isKnownFeedScope(value: string): value is LandingFeedScope {
  return (LANDING_FEED_SCOPES as readonly string[]).includes(value);
}

export function normalizeLandingFeedScope(
  rawFeedScope: string | string[] | undefined
): LandingFeedScope | null {
  const value = Array.isArray(rawFeedScope) ? rawFeedScope[0] : rawFeedScope;
  if (!value) {
    return null;
  }

  const normalized = value.trim().toLowerCase();
  if (!normalized) {
    return null;
  }

  return isKnownFeedScope(normalized) ? normalized : null;
}

type ResolveLandingFeedScopeInput = {
  rawFeedScope: string | string[] | undefined;
  isAuthenticated: boolean;
};

export function resolveLandingFeedScope({
  rawFeedScope,
  isAuthenticated,
}: ResolveLandingFeedScopeInput): LandingFeedScope {
  const normalized = normalizeLandingFeedScope(rawFeedScope);
  if (normalized) {
    if (normalized === 'following' && !isAuthenticated) {
      return DEFAULT_ANONYMOUS_SCOPE;
    }
    return normalized;
  }

  return isAuthenticated ? DEFAULT_AUTHENTICATED_SCOPE : DEFAULT_ANONYMOUS_SCOPE;
}

type ResolveEffectiveLandingFeedScopeInput = {
  initialFeedScope: LandingFeedScope | null;
  isAuthenticated: boolean;
};

export function resolveEffectiveLandingFeedScope({
  initialFeedScope,
  isAuthenticated,
}: ResolveEffectiveLandingFeedScopeInput): LandingFeedScope {
  if (isAuthenticated) {
    return initialFeedScope ?? DEFAULT_AUTHENTICATED_SCOPE;
  }

  if (initialFeedScope === 'following') {
    return DEFAULT_ANONYMOUS_SCOPE;
  }

  return initialFeedScope ?? DEFAULT_ANONYMOUS_SCOPE;
}
