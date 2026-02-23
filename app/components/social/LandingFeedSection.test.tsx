import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import LandingFeedSection from './LandingFeedSection';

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
  useFollowingFeedPosts: () => ({
    posts: [],
    isLoading: true,
    errorMessage: null,
  }),
}));

describe('LandingFeedSection', () => {
  it('renders feed skeleton list while following feed is loading', () => {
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
});
