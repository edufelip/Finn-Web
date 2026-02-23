'use client';

import type { LandingFeedScope } from '../../../lib/landing/feed-scope';
import type { LandingPostSortMode } from '../../../lib/landing/sort-landing-posts';
import FeedPostCard from './posts/FeedPostCard';
import FeedSortTabs from './posts/FeedSortTabs';
import type { LandingFeedPost } from './posts/types';

type FeaturedPostsSectionProps = {
  posts: LandingFeedPost[];
  searchQuery: string;
  sortMode: LandingPostSortMode;
  feedScope: LandingFeedScope | null;
};

export default function FeaturedPostsSection({
  posts,
  searchQuery,
  sortMode,
  feedScope,
}: FeaturedPostsSectionProps) {
  if (!posts.length) {
    if (searchQuery) {
      return (
        <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.08)]">
          <p className="text-sm font-semibold text-[color:var(--foreground)]">
            No posts match &quot;{searchQuery}&quot;.
          </p>
          <p className="mt-1 text-xs text-[color:var(--muted)]">
            Try fewer words or search by community title.
          </p>
        </section>
      );
    }
    return null;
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
