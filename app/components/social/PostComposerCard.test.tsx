import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import PostComposerCard from './PostComposerCard';

vi.mock('../auth/LandingAuthProvider', () => ({
  useLandingAuth: () => ({
    auth: {
      isLoadingAuth: true,
      isAuthenticated: false,
      displayName: 'Guest',
      session: null,
      client: null,
      signOut: vi.fn(),
    },
    openAuthModal: vi.fn(),
  }),
}));

vi.mock('./usePostingCommunities', () => ({
  usePostingCommunities: () => ({
    isLoadingCommunities: false,
    loadError: null,
    availableCommunities: [],
    effectiveCommunityId: 0,
    setSelectedCommunityId: vi.fn(),
    reloadFollowedCommunities: vi.fn(),
    resetToSeed: vi.fn(),
  }),
}));

vi.mock('./useFollowCommunity', () => ({
  useFollowCommunity: () => ({
    pendingCommunityId: null,
    followCommunity: vi.fn(async () => ({
      ok: true,
      message: 'Joined',
    })),
  }),
}));

vi.mock('./usePublishDiscussion', () => ({
  usePublishDiscussion: () => ({
    publishDiscussion: vi.fn(async () => ({
      ok: true,
      message: 'Published',
    })),
  }),
}));

describe('PostComposerCard', () => {
  it('marks composer as busy while auth state is loading', () => {
    const markup = renderToStaticMarkup(
      <PostComposerCard
        communities={[]}
        activeFeedScope="explore"
        onOptimisticCreate={vi.fn(() => 'temp-id')}
        onOptimisticCommit={vi.fn()}
        onOptimisticRollback={vi.fn()}
        onBackgroundReconcile={vi.fn()}
      />
    );

    expect(markup).toContain('aria-busy="true"');
    expect(markup).toContain('finn-skeleton');
  });
});
