'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLandingAuth } from '../auth/LandingAuthProvider';
import type { LandingFeedScope } from '../../../lib/landing/feed-scope';
import { resolveEffectiveLandingFeedScope } from '../../../lib/landing/feed-scope';
import type {
  LandingOptimisticPost,
  OptimisticPersistedPost,
  OptimisticPublishDraft,
} from '../../../lib/landing/optimistic-publish';
import {
  commitOptimisticLandingPost,
  createOptimisticLandingPost,
  createOptimisticPostClientId,
} from '../../../lib/landing/optimistic-publish';
import type { LandingPostSortMode } from '../../../lib/landing/sort-landing-posts';
import type { LandingPost } from '../../../lib/landing/types';
import LandingFeedSection from './LandingFeedSection';
import PostComposerCard from './PostComposerCard';

type ComposerCommunity = {
  id: number;
  title: string;
};

type FeedColumnControllerProps = {
  featuredPosts: LandingPost[];
  communities: ComposerCommunity[];
  searchQuery: string;
  sortMode: LandingPostSortMode;
  initialFeedScope: LandingFeedScope | null;
};

type OptimisticPostsByScope = Record<LandingFeedScope, LandingOptimisticPost[]>;
type ReconcileInput = {
  feedScope: LandingFeedScope;
  clientId: string;
  persistedPostId: number | null;
};

const FOLLOWING_RELOAD_DELAYS_MS = [0, 1200, 3200, 6500];
const EXPLORE_REFRESH_DELAYS_MS = [1200, 4200];
const RECONCILE_FALLBACK_PRUNE_DELAY_MS = 20_000;

function createEmptyOptimisticPostsByScope(): OptimisticPostsByScope {
  return {
    explore: [],
    following: [],
  };
}

function mapCommittedPosts(
  posts: LandingOptimisticPost[],
  clientId: string,
  persistedPost: OptimisticPersistedPost
): LandingOptimisticPost[] {
  return posts.map((post) =>
    post.clientId === clientId ? commitOptimisticLandingPost({ optimisticPost: post, persistedPost }) : post
  );
}

export default function FeedColumnController({
  featuredPosts,
  communities,
  searchQuery,
  sortMode,
  initialFeedScope,
}: FeedColumnControllerProps) {
  const router = useRouter();
  const { auth } = useLandingAuth();
  const [optimisticPostsByScope, setOptimisticPostsByScope] = useState<OptimisticPostsByScope>(
    createEmptyOptimisticPostsByScope
  );
  const [followingFeedReloadToken, setFollowingFeedReloadToken] = useState(0);
  const reconcileTimersRef = useRef(new Map<string, number[]>());

  const effectiveFeedScope = useMemo(
    () => resolveEffectiveLandingFeedScope({ initialFeedScope, isAuthenticated: auth.isAuthenticated }),
    [auth.isAuthenticated, initialFeedScope]
  );

  const clearReconcileTimers = useCallback((clientId: string) => {
    const timers = reconcileTimersRef.current.get(clientId);
    if (!timers?.length) {
      return;
    }

    timers.forEach((timerId) => window.clearTimeout(timerId));
    reconcileTimersRef.current.delete(clientId);
  }, []);

  const registerReconcileTimer = useCallback((clientId: string, timerId: number) => {
    const current = reconcileTimersRef.current.get(clientId);
    if (!current) {
      reconcileTimersRef.current.set(clientId, [timerId]);
      return;
    }

    current.push(timerId);
  }, []);

  useEffect(
    () => () => {
      for (const timers of reconcileTimersRef.current.values()) {
        timers.forEach((timerId) => window.clearTimeout(timerId));
      }
      reconcileTimersRef.current.clear();
    },
    []
  );

  const handleOptimisticCreate = useCallback((draft: OptimisticPublishDraft): string => {
    const clientId = createOptimisticPostClientId();
    const optimisticPost = createOptimisticLandingPost({
      clientId,
      content: draft.content,
      communityId: draft.communityId,
      communityTitle: draft.communityTitle,
      userId: draft.userId,
      userName: draft.userName,
      userPhotoUrl: draft.userPhotoUrl,
    });

    setOptimisticPostsByScope((current) => ({
      ...current,
      [draft.feedScope]: [optimisticPost, ...current[draft.feedScope]],
    }));

    return clientId;
  }, []);

  const handleOptimisticCommit = useCallback((clientId: string, persistedPost: OptimisticPersistedPost) => {
    setOptimisticPostsByScope((current) => ({
      explore: mapCommittedPosts(current.explore, clientId, persistedPost),
      following: mapCommittedPosts(current.following, clientId, persistedPost),
    }));
  }, []);

  const handleOptimisticRollback = useCallback((clientId: string) => {
    clearReconcileTimers(clientId);
    setOptimisticPostsByScope((current) => ({
      explore: current.explore.filter((post) => post.clientId !== clientId),
      following: current.following.filter((post) => post.clientId !== clientId),
    }));
  }, [clearReconcileTimers]);

  const handleBackgroundReconcile = useCallback(
    ({ feedScope, clientId, persistedPostId }: ReconcileInput) => {
      clearReconcileTimers(clientId);

      const fallbackTimerId = window.setTimeout(() => {
        setOptimisticPostsByScope((current) => ({
          explore: current.explore.filter((post) => post.clientId !== clientId),
          following: current.following.filter((post) => post.clientId !== clientId),
        }));
        clearReconcileTimers(clientId);
      }, RECONCILE_FALLBACK_PRUNE_DELAY_MS);
      registerReconcileTimer(clientId, fallbackTimerId);

      if (feedScope === 'following') {
        FOLLOWING_RELOAD_DELAYS_MS.forEach((delay) => {
          const timerId = window.setTimeout(() => {
            setFollowingFeedReloadToken((value) => value + 1);
          }, delay);
          registerReconcileTimer(clientId, timerId);
        });
        return;
      }

      if (!persistedPostId) {
        return;
      }

      EXPLORE_REFRESH_DELAYS_MS.forEach((delay) => {
        const timerId = window.setTimeout(() => {
          router.refresh();
        }, delay);
        registerReconcileTimer(clientId, timerId);
      });
    },
    [clearReconcileTimers, registerReconcileTimer, router]
  );

  const handlePruneOptimisticPosts = useCallback((feedScope: LandingFeedScope, clientIds: string[]) => {
    if (!clientIds.length) {
      return;
    }

    clientIds.forEach((clientId) => clearReconcileTimers(clientId));
    const resolvedClientIds = new Set(clientIds);
    setOptimisticPostsByScope((current) => ({
      ...current,
      [feedScope]: current[feedScope].filter((post) => !resolvedClientIds.has(post.clientId)),
    }));
  }, [clearReconcileTimers]);

  return (
    <>
      <PostComposerCard
        communities={communities}
        activeFeedScope={effectiveFeedScope}
        onOptimisticCreate={handleOptimisticCreate}
        onOptimisticCommit={handleOptimisticCommit}
        onOptimisticRollback={handleOptimisticRollback}
        onBackgroundReconcile={handleBackgroundReconcile}
      />
      <LandingFeedSection
        featuredPosts={featuredPosts}
        searchQuery={searchQuery}
        sortMode={sortMode}
        initialFeedScope={initialFeedScope}
        optimisticPostsByScope={optimisticPostsByScope}
        followingFeedReloadToken={followingFeedReloadToken}
        onPruneOptimisticPosts={handlePruneOptimisticPosts}
      />
    </>
  );
}
