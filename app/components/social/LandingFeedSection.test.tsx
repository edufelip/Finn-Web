import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import LandingFeedSection from './LandingFeedSection';

const mockFollowingFeed = vi.hoisted(() => ({
  posts: [] as Array<unknown>,
  isLoading: true,
  errorMessage: null as string | null,
}));

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    replace: vi.fn(),
  }),
}));

vi.mock('../auth/LandingAuthProvider', () => ({
  useLandingAuth: () => ({
    auth: {
      isLoadingAuth: false,
      isAuthenticated: true,
      session: { user: { id: 'user-1' } },
      client: null,
    },
  }),
}));

vi.mock('./useFollowingFeedPosts', () => ({
  useFollowingFeedPosts: () => mockFollowingFeed,
}));

describe('LandingFeedSection', () => {
  it('renders feed skeleton list while following feed is loading', () => {
    mockFollowingFeed.posts = [];
    mockFollowingFeed.isLoading = true;
    mockFollowingFeed.errorMessage = null;

    const markup = renderToStaticMarkup(
      <LandingFeedSection
        featuredPosts={[]}
        searchQuery=""
        sortMode="hot"
        initialFeedScope="following"
        optimisticPostsByScope={{
          explore: [],
          following: [],
        }}
        followingFeedReloadToken={0}
        onPruneOptimisticPosts={vi.fn()}
      />
    );

    expect(markup).toContain('aria-label="Loading feed posts"');
    expect(markup).not.toContain('Loading followed-community posts...');
  });

  it('renders personalized actions when following feed has no results', () => {
    mockFollowingFeed.posts = [];
    mockFollowingFeed.isLoading = false;
    mockFollowingFeed.errorMessage = null;

    const markup = renderToStaticMarkup(
      <LandingFeedSection
        featuredPosts={[]}
        searchQuery="ml"
        sortMode="hot"
        initialFeedScope="following"
        optimisticPostsByScope={{
          explore: [],
          following: [],
        }}
        followingFeedReloadToken={0}
        onPruneOptimisticPosts={vi.fn()}
      />
    );

    expect(markup).toContain('No followed-community posts match &quot;ml&quot;.');
    expect(markup).toContain('Follow communities');
    expect(markup).toContain('Clear filter');
    expect(markup).toContain('Explore topics');
    expect(markup).toContain('Explore all');
  });
});
