import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import ComposerAuthenticatedPanel from './ComposerAuthenticatedPanel';

describe('ComposerAuthenticatedPanel', () => {
  it('renders skeleton form while communities are loading', () => {
    const markup = renderToStaticMarkup(
      <ComposerAuthenticatedPanel
        isLoadingCommunities
        loadError={null}
        availableCommunities={[]}
        topTrendingCommunities={[]}
        pendingCommunityId={null}
        onJoinCommunity={vi.fn()}
        selectedCommunityId={0}
        onCommunityChange={vi.fn()}
        content=""
        onContentChange={vi.fn()}
        guidance={{
          minCharactersRequired: 3,
          remainingCharacters: 3,
          hasMinimumCharacters: false,
          hasSelectedCommunity: false,
          matchesPostingPolicy: false,
          isReadyToPublish: false,
        }}
        canSubmit={false}
        isSubmitting={false}
        onSubmit={vi.fn()}
      />
    );

    expect(markup).toContain('finn-skeleton');
    expect(markup).not.toContain('Loading your followed communities...');
  });
});
