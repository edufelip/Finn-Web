import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import FeedEmptyStateCard from './FeedEmptyStateCard';

describe('FeedEmptyStateCard', () => {
  it('renders actionable links for personalized empty-state actions', () => {
    const markup = renderToStaticMarkup(
      <FeedEmptyStateCard
        state={{
          title: 'No posts',
          description: 'Try these next steps.',
          actions: ['follow_communities', 'clear_filter', 'explore_topics', 'explore_all'],
        }}
        sortMode="top"
        feedScope="following"
        isAuthenticated
      />
    );

    expect(markup).toContain('Follow communities');
    expect(markup).toContain('Clear filter');
    expect(markup).toContain('Explore topics');
    expect(markup).toContain('Explore all');
    expect(markup).toContain('href="/?sort=top&amp;feed=following#composer"');
    expect(markup).toContain('href="/?sort=top&amp;feed=following"');
    expect(markup).toContain('href="/?sort=top&amp;feed=following#topics"');
    expect(markup).toContain('href="/?sort=top&amp;feed=explore"');
  });

  it('keeps authenticated explore context for follow-communities action', () => {
    const markup = renderToStaticMarkup(
      <FeedEmptyStateCard
        state={{
          title: 'No posts',
          description: 'Try these next steps.',
          actions: ['follow_communities'],
        }}
        sortMode="hot"
        feedScope="explore"
        isAuthenticated
      />
    );

    expect(markup).toContain('href="/?feed=explore#composer"');
    expect(markup).not.toContain('feed=following#composer');
  });
});
