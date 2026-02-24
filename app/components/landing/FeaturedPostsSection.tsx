'use client';

import type { LandingFeedScope } from '../../../lib/landing/feed-scope';
import { resolveLandingFeedEmptyState } from '../../../lib/landing/feed-empty-state';
import type { LandingPostSortMode } from '../../../lib/landing/sort-landing-posts';
import FeedEmptyStateCard from '../social/FeedEmptyStateCard';
import FeedPostCard from './posts/FeedPostCard';
import FeedSortTabs from './posts/FeedSortTabs';
import type { LandingFeedPost } from './posts/types';

type FeaturedPostsSectionProps = {
  posts: LandingFeedPost[];
  searchQuery: string;
  sortMode: LandingPostSortMode;
  feedScope: LandingFeedScope | null;
  isAuthenticated: boolean;
};

export default function FeaturedPostsSection({
  posts,
  searchQuery,
  sortMode,
  feedScope,
  isAuthenticated,
}: FeaturedPostsSectionProps) {
  if (!posts.length) {
    const emptyState = resolveLandingFeedEmptyState({
      searchQuery,
      feedScope: feedScope ?? 'explore',
      isAuthenticated,
    });

    return (
      <FeedEmptyStateCard
        state={emptyState}
        sortMode={sortMode}
        feedScope={feedScope}
        isAuthenticated={isAuthenticated}
      />
    );
  }

  return (
    <section className="space-y-3.5">
      <FeedSortTabs searchQuery={searchQuery} sortMode={sortMode} feedScope={feedScope} />

      <div className="space-y-3.5">
        {posts.map((post) => (
          <FeedPostCard
            key={'clientId' in post ? post.clientId : post.id}
            post={post}
            sortMode={sortMode}
            feedScope={feedScope}
          />
        ))}
      </div>
    </section>
  );
}
