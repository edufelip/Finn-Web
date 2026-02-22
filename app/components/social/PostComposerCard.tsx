'use client';

import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useLandingAuth } from '../auth/LandingAuthProvider';
import ComposerFollowRecommendations from './ComposerFollowRecommendations';
import ComposerPublishForm from './ComposerPublishForm';
import { useFollowCommunity } from './useFollowCommunity';
import { usePostingCommunities } from './usePostingCommunities';

type ComposerCommunity = {
  id: number;
  title: string;
};

type PostComposerCardProps = {
  communities: ComposerCommunity[];
};

type SubmitState = {
  status: 'idle' | 'pending' | 'success' | 'error';
  message: string;
};

export default function PostComposerCard({ communities }: PostComposerCardProps) {
  const router = useRouter();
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

  const canSubmit =
    auth.isAuthenticated &&
    content.trim().length >= 3 &&
    !postingCommunities.isLoadingCommunities &&
    postingCommunities.effectiveCommunityId > 0 &&
    postingCommunities.availableCommunities.length > 0;

  const handleSignOut = async () => {
    await auth.signOut();
    postingCommunities.resetToSeed();
    setSubmitState({ status: 'idle', message: '' });
  };

  const handleJoinCommunity = async (communityId: number) => {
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
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!auth.client || !canSubmit || !auth.session?.user?.id) {
      return;
    }

    setSubmitState({ status: 'pending', message: 'Publishing your discussion...' });
    const { error } = await auth.client.from('posts').insert({
      content: content.trim(),
      community_id: postingCommunities.effectiveCommunityId,
      user_id: auth.session.user.id,
    });

    if (error) {
      setSubmitState({ status: 'error', message: error.message });
      return;
    }

    setContent('');
    setSubmitState({ status: 'success', message: 'Discussion published. Refreshing feed...' });
    router.refresh();
  };

  return (
    <section
      id="composer"
      className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.08)] sm:p-4 2xl:p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--primary)]/15 text-sm font-semibold text-[color:var(--foreground)]">
            {auth.isAuthenticated ? auth.displayName.slice(0, 1).toUpperCase() : 'U'}
          </div>
          <div className="min-w-0">
            <h2 className="line-clamp-1 text-[15px] font-semibold leading-[1.25] text-[color:var(--foreground)] 2xl:leading-[1.32]">
              Start a discussion
            </h2>
            <p className="mt-0.5 text-xs leading-[1.35] text-[color:var(--muted)] 2xl:leading-[1.45]">
              {auth.isAuthenticated
                ? `Signed in as ${auth.displayName}.`
                : 'Sign in to start a discussion.'}
            </p>
          </div>
        </div>
        {auth.isAuthenticated ? (
          <button
            type="button"
            onClick={handleSignOut}
            className="rounded-full border border-[color:var(--outline)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--foreground)] transition hover:border-[color:var(--primary)]"
          >
            Sign out
          </button>
        ) : null}
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs 2xl:mt-3.5">
        <span className="rounded-full border border-[color:var(--outline)] bg-[color:var(--background)] px-3 py-1 text-[11px] text-[color:var(--muted)]">
          High-signal only
        </span>
        <span className="rounded-full border border-[color:var(--outline)] bg-[color:var(--background)] px-3 py-1 text-[11px] text-[color:var(--muted)]">
          Be specific
        </span>
        <span className="rounded-full border border-[color:var(--outline)] bg-[color:var(--background)] px-3 py-1 text-[11px] text-[color:var(--muted)]">
          Cite context
        </span>
      </div>

      {auth.isLoadingAuth ? (
        <p className="mt-4 text-sm text-[color:var(--muted)]">Loading authentication status...</p>
      ) : null}

      {!auth.isLoadingAuth && auth.isAuthenticated ? (
        <div className="mt-4">
          {postingCommunities.isLoadingCommunities ? (
            <p className="text-sm text-[color:var(--muted)]">Loading your followed communities...</p>
          ) : postingCommunities.loadError ? (
            <p className="text-sm text-rose-600">{postingCommunities.loadError}</p>
          ) : postingCommunities.availableCommunities.length === 0 ? (
            <ComposerFollowRecommendations
              communities={topTrendingCommunities}
              pendingCommunityId={follow.pendingCommunityId}
              onJoin={handleJoinCommunity}
            />
          ) : (
            <ComposerPublishForm
              communities={postingCommunities.availableCommunities}
              selectedCommunityId={postingCommunities.effectiveCommunityId}
              onCommunityChange={postingCommunities.setSelectedCommunityId}
              content={content}
              onContentChange={setContent}
              canSubmit={canSubmit}
              isSubmitting={submitState.status === 'pending'}
              onSubmit={handleSubmit}
            />
          )}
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
