import { normalizeSearchQuery } from './filter-landing-data';
import type { LandingFeedScope } from './feed-scope';
import type { LandingPost } from './types';

export const LANDING_POST_SORT_MODES = ['hot', 'new', 'top'] as const;

export type LandingPostSortMode = (typeof LANDING_POST_SORT_MODES)[number];

type LandingFeedHrefInput = {
  searchQuery: string;
  sortMode: LandingPostSortMode;
  feedScope?: LandingFeedScope | null;
};

const DEFAULT_SORT_MODE: LandingPostSortMode = 'hot';
const HOUR_MS = 60 * 60 * 1000;

function isKnownSortMode(value: string): value is LandingPostSortMode {
  return (LANDING_POST_SORT_MODES as readonly string[]).includes(value);
}

function toTimestamp(createdAt: string | null): number {
  if (!createdAt) {
    return 0;
  }

  const timestamp = Date.parse(createdAt);
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function engagementScore(post: LandingPost): number {
  return post.likesCount + post.commentsCount * 2;
}

function hotScore(post: LandingPost, nowMs: number): number {
  const ageHours = Math.max((nowMs - toTimestamp(post.createdAt)) / HOUR_MS, 0);
  return engagementScore(post) / Math.pow(ageHours + 2, 1.25);
}

function compareByRecency(a: LandingPost, b: LandingPost): number {
  return toTimestamp(b.createdAt) - toTimestamp(a.createdAt);
}

function compareByEngagement(a: LandingPost, b: LandingPost): number {
  return engagementScore(b) - engagementScore(a);
}

function compareById(a: LandingPost, b: LandingPost): number {
  return b.id - a.id;
}

export function normalizeLandingPostSort(rawSort: string | string[] | undefined): LandingPostSortMode {
  const value = Array.isArray(rawSort) ? rawSort[0] : rawSort;
  if (!value) {
    return DEFAULT_SORT_MODE;
  }

  const normalized = value.trim().toLowerCase();
  return isKnownSortMode(normalized) ? normalized : DEFAULT_SORT_MODE;
}

export function sortLandingPosts(posts: LandingPost[], sortMode: LandingPostSortMode): LandingPost[] {
  const nowMs = Date.now();
  const sorted = [...posts];

  if (sortMode === 'new') {
    return sorted.sort((a, b) => compareByRecency(a, b) || compareByEngagement(a, b) || compareById(a, b));
  }

  if (sortMode === 'top') {
    return sorted.sort((a, b) => compareByEngagement(a, b) || compareByRecency(a, b) || compareById(a, b));
  }

  return sorted.sort((a, b) => hotScore(b, nowMs) - hotScore(a, nowMs) || compareByRecency(a, b) || compareById(a, b));
}

export function buildLandingFeedHref({ searchQuery, sortMode, feedScope }: LandingFeedHrefInput): string {
  const params = new URLSearchParams();
  const normalizedQuery = normalizeSearchQuery(searchQuery);

  if (normalizedQuery) {
    params.set('q', normalizedQuery);
  }

  if (sortMode !== DEFAULT_SORT_MODE) {
    params.set('sort', sortMode);
  }

  if (feedScope) {
    params.set('feed', feedScope);
  }

  const queryString = params.toString();
  return queryString ? `/?${queryString}` : '/';
}
