'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo } from 'react';
import FeaturedPostsSection from '../landing/FeaturedPostsSection';
import { useLandingAuth } from '../auth/LandingAuthProvider';
import type { LandingFeedScope } from '../../../lib/landing/feed-scope';
import { filterLandingPostsByQuery } from '../../../lib/landing/filter-landing-posts';
import { buildLandingFeedHref, sortLandingPosts } from '../../../lib/landing/sort-landing-posts';
import type { LandingPostSortMode } from '../../../lib/landing/sort-landing-posts';
import type { LandingPost } from '../../../lib/landing/types';
import FeedScopeTabs from './FeedScopeTabs';
import { useFollowingFeedPosts } from './useFollowingFeedPosts';

type LandingFeedSectionProps = {
  featuredPosts: LandingPost[];
  searchQuery: string;
  sortMode: LandingPostSortMode;
  initialFeedScope: LandingFeedScope | null;
};

function resolveEffectiveFeedScope(
  initialFeedScope: LandingFeedScope | null,
  isAuthenticated: boolean
): LandingFeedScope {
  if (isAuthenticated) {
    return initialFeedScope ?? 'following';
  }

  if (initialFeedScope === 'following') {
    return 'explore';
  }

  return initialFeedScope ?? 'explore';
}

export default function LandingFeedSection({
  featuredPosts,
  searchQuery,
  sortMode,
  initialFeedScope,
}: LandingFeedSectionProps) {
  const router = useRouter();
  const { auth } = useLandingAuth();
  const followingFeed = useFollowingFeedPosts({
    client: auth.client,
    isAuthenticated: auth.isAuthenticated,
    currentUserId: auth.session?.user?.id ?? null,
  });

  const effectiveFeedScope = useMemo(
    () => resolveEffectiveFeedScope(initialFeedScope, auth.isAuthenticated),
    [auth.isAuthenticated, initialFeedScope]
  );

  useEffect(() => {
    if (auth.isLoadingAuth) {
      return;
    }

    if (auth.isAuthenticated && !initialFeedScope) {
      router.replace(buildLandingFeedHref({ searchQuery, sortMode, feedScope: 'following' }));
      return;
    }

    if (!auth.isAuthenticated && initialFeedScope === 'following') {
      router.replace(buildLandingFeedHref({ searchQuery, sortMode, feedScope: 'explore' }));
    }
  }, [auth.isAuthenticated, auth.isLoadingAuth, initialFeedScope, router, searchQuery, sortMode]);

  const feedScopeForLinks = auth.isAuthenticated || initialFeedScope ? effectiveFeedScope : null;
  const sortedFollowingPosts = useMemo(() => {
    const filteredPosts = filterLandingPostsByQuery(followingFeed.posts, searchQuery);
    return sortLandingPosts(filteredPosts, sortMode);
  }, [followingFeed.posts, searchQuery, sortMode]);

  const isFollowingMode = effectiveFeedScope === 'following' && auth.isAuthenticated;
  const canRenderPosts = !isFollowingMode || (!followingFeed.isLoading && !followingFeed.errorMessage);

  if (isFollowingMode && !followingFeed.isLoading && !followingFeed.errorMessage && !sortedFollowingPosts.length) {
    return (
      <section className="space-y-3.5">
        <FeedScopeTabs activeScope={effectiveFeedScope} searchQuery={searchQuery} sortMode={sortMode} />
        <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.08)]">
          <p className="text-sm font-semibold text-[color:var(--foreground)]">
            {searchQuery
              ? `No followed-community posts match "${searchQuery}".`
              : 'Followed communities have no approved posts yet.'}
          </p>
          <p className="mt-1 text-xs text-[color:var(--muted)]">
            Switch to Explore all to browse posts from across Finn.
          </p>
          <Link
            href={buildLandingFeedHref({ searchQuery, sortMode, feedScope: 'explore' })}
            className="mt-3 inline-flex rounded-full border border-[color:var(--outline)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--foreground)] transition hover:border-[color:var(--primary)]"
          >
            Explore all
          </Link>
        </section>
      </section>
    );
  }

  return (
    <section className="space-y-3.5">
      {!auth.isLoadingAuth && auth.isAuthenticated ? (
        <FeedScopeTabs activeScope={effectiveFeedScope} searchQuery={searchQuery} sortMode={sortMode} />
      ) : null}

      {isFollowingMode && followingFeed.isLoading ? (
        <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.08)]">
          <p className="text-sm text-[color:var(--muted)]">Loading followed-community posts...</p>
        </section>
      ) : null}

      {isFollowingMode && followingFeed.errorMessage ? (
        <section className="rounded-2xl border border-rose-300/60 bg-rose-50/70 p-4 text-rose-700 dark:border-rose-900/80 dark:bg-rose-950/20 dark:text-rose-300">
          <p className="text-sm font-medium">Could not load your following feed.</p>
          <p className="mt-1 text-xs">{followingFeed.errorMessage}</p>
        </section>
      ) : null}

      {canRenderPosts ? (
        <FeaturedPostsSection
          posts={isFollowingMode ? sortedFollowingPosts : featuredPosts}
          searchQuery={searchQuery}
          sortMode={sortMode}
          feedScope={feedScopeForLinks}
        />
      ) : null}
    </section>
  );
}
