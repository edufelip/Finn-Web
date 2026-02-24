import { describe, expect, it } from 'vitest';
import { resolveLandingFeedEmptyState } from './feed-empty-state';

describe('resolveLandingFeedEmptyState', () => {
  it('returns following search-empty actions with clear and explore-all options', () => {
    const state = resolveLandingFeedEmptyState({
      searchQuery: 'remote',
      feedScope: 'following',
      isAuthenticated: true,
    });

    expect(state.title).toContain('No followed-community posts match "remote".');
    expect(state.actions).toEqual(['clear_filter', 'follow_communities', 'explore_topics', 'explore_all']);
  });

  it('returns following empty actions without clear filter when no query exists', () => {
    const state = resolveLandingFeedEmptyState({
      searchQuery: '',
      feedScope: 'following',
      isAuthenticated: true,
    });

    expect(state.title).toContain('Followed communities have no approved posts yet.');
    expect(state.actions).toEqual(['follow_communities', 'explore_topics', 'explore_all']);
  });

  it('returns explore search-empty actions with clear filter', () => {
    const state = resolveLandingFeedEmptyState({
      searchQuery: 'design systems',
      feedScope: 'explore',
      isAuthenticated: false,
    });

    expect(state.title).toContain('No posts match "design systems".');
    expect(state.actions).toEqual(['clear_filter', 'follow_communities', 'explore_topics']);
  });

  it('returns anonymous explore no-query state without clear filter', () => {
    const state = resolveLandingFeedEmptyState({
      searchQuery: '',
      feedScope: 'explore',
      isAuthenticated: false,
    });

    expect(state.title).toContain('No public posts are available right now.');
    expect(state.actions).toEqual(['follow_communities', 'explore_topics']);
  });
});
