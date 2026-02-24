import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import FeaturedPostsSection from './FeaturedPostsSection';

describe('FeaturedPostsSection empty states', () => {
  it('renders personalized empty-state actions for search-empty results', () => {
    const markup = renderToStaticMarkup(
      <FeaturedPostsSection
        posts={[]}
        searchQuery="rust"
        sortMode="hot"
        feedScope={null}
        isAuthenticated={false}
      />
    );

    expect(markup).toContain('No posts match &quot;rust&quot;.');
    expect(markup).toContain('Follow communities');
    expect(markup).toContain('Clear filter');
    expect(markup).toContain('Explore topics');
    expect(markup).toContain('href="/?feed=explore#composer"');
    expect(markup).toContain('href="/"');
    expect(markup).toContain('href="/#topics"');
  });

  it('does not show clear-filter action when there is no active query', () => {
    const markup = renderToStaticMarkup(
      <FeaturedPostsSection
        posts={[]}
        searchQuery=""
        sortMode="hot"
        feedScope="explore"
        isAuthenticated={true}
      />
    );

    expect(markup).toContain('No posts are available in Explore right now.');
    expect(markup).not.toContain('Clear filter');
    expect(markup).toContain('Follow communities');
    expect(markup).toContain('Explore topics');
    expect(markup).toContain('href="/?feed=explore#composer"');
  });
});
