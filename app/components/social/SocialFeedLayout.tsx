import type { LandingFeedScope } from '../../../lib/landing/feed-scope';
import type { LandingData } from '../../../lib/landing/types';
import { buildLandingFeedHref } from '../../../lib/landing/sort-landing-posts';
import type { LandingPostSortMode } from '../../../lib/landing/sort-landing-posts';
import Link from 'next/link';
import CommunityRail from './CommunityRail';
import FeedInsightsRail from './FeedInsightsRail';
import LandingFeedSection from './LandingFeedSection';
import PostComposerCard from './PostComposerCard';

type SocialFeedLayoutProps = {
  landingData: LandingData;
  appStoreUrl: string;
  playStoreUrl: string;
  searchQuery: string;
  sortMode: LandingPostSortMode;
  feedScope: LandingFeedScope | null;
};

export default function SocialFeedLayout({
  landingData,
  appStoreUrl,
  playStoreUrl,
  searchQuery,
  sortMode,
  feedScope,
}: SocialFeedLayoutProps) {
  return (
    <section className="grid grid-cols-1 gap-5 md:grid-cols-12 lg:gap-6">
      <div className="hidden md:col-span-3 md:block xl:col-span-2">
        <div className="md:sticky md:top-24 md:h-fit">
          <CommunityRail communities={landingData.communities} />
        </div>
      </div>

      <div className="space-y-4 md:col-span-9 lg:col-span-6 xl:col-span-7">
        {searchQuery ? (
          <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.08)] sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--muted)]">
                  Search results
                </p>
                <p className="text-sm text-[color:var(--foreground)]">
                  Showing results for <span className="font-semibold">&quot;{searchQuery}&quot;</span>.
                </p>
                {feedScope === 'following' ? (
                  <p className="text-xs text-[color:var(--muted)]">
                    Filtering your followed-community feed.
                  </p>
                ) : (
                  <p className="text-xs text-[color:var(--muted)]">
                    {landingData.posts.length} posts · {landingData.communities.length} communities ·{' '}
                    {landingData.topics.length} topics
                  </p>
                )}
              </div>
              <Link
                href={buildLandingFeedHref({ searchQuery: '', sortMode, feedScope })}
                className="rounded-full border border-[color:var(--outline)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--muted)] transition hover:border-[color:var(--primary)] hover:text-[color:var(--foreground)]"
              >
                Clear
              </Link>
            </div>
          </section>
        ) : null}

        <PostComposerCard
          communities={landingData.communities.map((community) => ({
            id: community.id,
            title: community.title,
          }))}
        />
        <LandingFeedSection
          featuredPosts={landingData.posts}
          searchQuery={searchQuery}
          sortMode={sortMode}
          initialFeedScope={feedScope}
        />
      </div>

      <div className="md:col-span-12 lg:col-span-3">
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <FeedInsightsRail
            landingData={landingData}
            communities={landingData.communities}
            appStoreUrl={appStoreUrl}
            playStoreUrl={playStoreUrl}
            withAnchors
          />
        </div>
      </div>
    </section>
  );
}
