'use client';

import { useCallback, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { useLandingAuth } from '../auth/LandingAuthProvider';
import type { LandingFeedScope } from '../../../lib/landing/feed-scope';
import type { OptimisticPersistedPost, OptimisticPublishDraft } from '../../../lib/landing/optimistic-publish';
import ComposerAuthenticatedPanel from './ComposerAuthenticatedPanel';
import ComposerCardHeader from './ComposerCardHeader';
import ComposerToneChips from './ComposerToneChips';
import { deriveComposerGuidance } from './composer-guidance';
import { useFollowCommunity } from './useFollowCommunity';
import { usePublishDiscussion } from './usePublishDiscussion';
import { usePostingCommunities } from './usePostingCommunities';
import ComposerAuthStateSkeleton from './skeletons/ComposerAuthStateSkeleton';

type ComposerCommunity = {
  id: number;
  title: string;
};

type PostComposerCardProps = {
  communities: ComposerCommunity[];
  activeFeedScope: LandingFeedScope;
  onOptimisticCreate: (draft: OptimisticPublishDraft) => string;
  onOptimisticCommit: (clientId: string, persistedPost: OptimisticPersistedPost) => void;
  onOptimisticRollback: (clientId: string) => void;
  onBackgroundReconcile: (input: {
    feedScope: LandingFeedScope;
    clientId: string;
    persistedPostId: number | null;
  }) => void;
};

type SubmitState = {
  status: 'idle' | 'pending' | 'success' | 'error';
  message: string;
};

export default function PostComposerCard({
  communities,
  activeFeedScope,
  onOptimisticCreate,
  onOptimisticCommit,
  onOptimisticRollback,
  onBackgroundReconcile,
}: PostComposerCardProps) {
  const { auth, openAuthModal } = useLandingAuth();
  const [content, setContent] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle', message: '' });
  const topTrendingCommunities = useMemo(() => communities.slice(0, 5), [communities]);
  const postingCommunities = usePostingCommunities({
    client: auth.client,
    isAuthenticated: auth.isAuthenticated,
    currentUserId: auth.session?.user?.id ?? null,
    seedCommunities: communities,
  });
  const follow = useFollowCommunity({
    client: auth.client,
    userId: auth.session?.user?.id ?? null,
  });
  const { publishDiscussion } = usePublishDiscussion({
    client: auth.client,
    session: auth.session,
    fallbackDisplayName: auth.displayName,
    activeFeedScope,
    onOptimisticCreate,
    onOptimisticCommit,
    onOptimisticRollback,
    onBackgroundReconcile,
  });
  const composerGuidance = useMemo(
    () =>
      deriveComposerGuidance({
        content,
        selectedCommunityId: postingCommunities.effectiveCommunityId,
        availableCommunities: postingCommunities.availableCommunities,
      }),
    [content, postingCommunities.availableCommunities, postingCommunities.effectiveCommunityId]
  );

  const canSubmit =
    auth.isAuthenticated &&
    !postingCommunities.isLoadingCommunities &&
    composerGuidance.isReadyToPublish;

  const handleSignOut = useCallback(async () => {
    await auth.signOut();
    postingCommunities.resetToSeed();
    setSubmitState({ status: 'idle', message: '' });
  }, [auth, postingCommunities]);

  const handleJoinCommunity = useCallback(async (communityId: number) => {
    setSubmitState({ status: 'pending', message: 'Joining community...' });
    const result = await follow.followCommunity(communityId);
    setSubmitState({
      status: result.ok ? 'success' : 'error',
      message: result.message,
    });

    if (!result.ok) {
      return;
    }

    postingCommunities.setSelectedCommunityId(communityId);
    postingCommunities.reloadFollowedCommunities();
  }, [follow, postingCommunities]);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!canSubmit) {
        return;
      }

      const selectedCommunity =
        postingCommunities.availableCommunities.find(
          (community) => community.id === postingCommunities.effectiveCommunityId
        ) ?? communities.find((community) => community.id === postingCommunities.effectiveCommunityId);

      if (!selectedCommunity) {
        setSubmitState({ status: 'error', message: 'Select a community to publish.' });
        return;
      }

      setSubmitState({ status: 'pending', message: 'Publishing your discussion...' });
      const result = await publishDiscussion({
        content,
        selectedCommunity,
      });
      if (result.ok) {
        setContent('');
        setSubmitState({ status: 'success', message: result.message });
        return;
      }

      setSubmitState({ status: 'error', message: result.message });
    },
    [
      canSubmit,
      communities,
      content,
      publishDiscussion,
      postingCommunities.availableCommunities,
      postingCommunities.effectiveCommunityId,
    ]
  );

  return (
    <section
      id="composer"
      className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.08)] sm:p-4 2xl:p-5"
      aria-busy={auth.isLoadingAuth || postingCommunities.isLoadingCommunities}
    >
      <ComposerCardHeader
        isAuthenticated={auth.isAuthenticated}
        displayName={auth.displayName}
        onSignOut={handleSignOut}
      />

      <ComposerToneChips />

      {auth.isLoadingAuth ? (
        <div className="mt-4">
          <ComposerAuthStateSkeleton />
        </div>
      ) : null}

      {!auth.isLoadingAuth && auth.isAuthenticated ? (
        <div className="mt-4">
          <ComposerAuthenticatedPanel
            isLoadingCommunities={postingCommunities.isLoadingCommunities}
            loadError={postingCommunities.loadError}
            availableCommunities={postingCommunities.availableCommunities}
            topTrendingCommunities={topTrendingCommunities}
            pendingCommunityId={follow.pendingCommunityId}
            onJoinCommunity={handleJoinCommunity}
            selectedCommunityId={postingCommunities.effectiveCommunityId}
            onCommunityChange={postingCommunities.setSelectedCommunityId}
            content={content}
            onContentChange={setContent}
            guidance={composerGuidance}
            canSubmit={canSubmit}
            isSubmitting={submitState.status === 'pending'}
            onSubmit={handleSubmit}
          />
        </div>
      ) : null}

      {!auth.isLoadingAuth && !auth.isAuthenticated ? (
        <div className="mt-4">
          <button
            type="button"
            onClick={openAuthModal}
            className="rounded-full bg-[color:var(--primary)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition hover:brightness-110"
          >
            Log in to start discussion
          </button>
        </div>
      ) : null}

      {submitState.message ? (
        <p
          className={`mt-3 text-sm ${
            submitState.status === 'error' ? 'text-rose-600' : 'text-[color:var(--muted)]'
          }`}
        >
          {submitState.message}
        </p>
      ) : null}
    </section>
  );
}
