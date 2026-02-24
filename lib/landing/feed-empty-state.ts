import type { LandingFeedScope } from './feed-scope';
import { normalizeSearchQuery } from './filter-landing-data';

export const LANDING_EMPTY_ACTIONS = [
  'follow_communities',
  'clear_filter',
  'explore_topics',
  'explore_all',
] as const;

export type LandingEmptyAction = (typeof LANDING_EMPTY_ACTIONS)[number];

export type LandingFeedEmptyState = {
  title: string;
  description: string;
  actions: LandingEmptyAction[];
};

type ResolveLandingFeedEmptyStateInput = {
  searchQuery: string;
  feedScope: LandingFeedScope;
  isAuthenticated: boolean;
};

export function resolveLandingFeedEmptyState({
  searchQuery,
  feedScope,
  isAuthenticated,
}: ResolveLandingFeedEmptyStateInput): LandingFeedEmptyState {
  const normalizedQuery = normalizeSearchQuery(searchQuery);
  const hasQuery = normalizedQuery.length > 0;

  if (feedScope === 'following') {
    if (hasQuery) {
      return {
        title: `No followed-community posts match "${normalizedQuery}".`,
        description: 'Clear the filter, follow more communities, or explore related topics.',
        actions: ['clear_filter', 'follow_communities', 'explore_topics', 'explore_all'],
      };
    }

    return {
      title: 'Followed communities have no approved posts yet.',
      description: 'Follow communities or explore topics to keep your feed moving.',
      actions: ['follow_communities', 'explore_topics', 'explore_all'],
    };
  }

  if (hasQuery) {
    return {
      title: `No posts match "${normalizedQuery}".`,
      description: 'Clear the filter, follow communities, or explore related topics.',
      actions: ['clear_filter', 'follow_communities', 'explore_topics'],
    };
  }

  if (isAuthenticated) {
    return {
      title: 'No posts are available in Explore right now.',
      description: 'Follow communities or explore topics to find active conversations.',
      actions: ['follow_communities', 'explore_topics'],
    };
  }

  return {
    title: 'No public posts are available right now.',
    description: 'Follow communities or explore topics while fresh discussions arrive.',
    actions: ['follow_communities', 'explore_topics'],
  };
}
