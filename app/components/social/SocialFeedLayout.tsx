import FeaturedPostsSection from '../landing/FeaturedPostsSection';
import type { LandingData } from '../../../lib/landing/types';
import CommunityRail from './CommunityRail';
import FeedInsightsRail from './FeedInsightsRail';
import PostComposerCard from './PostComposerCard';

type SocialFeedLayoutProps = {
  landingData: LandingData;
  appStoreUrl: string;
  playStoreUrl: string;
};

export default function SocialFeedLayout({
  landingData,
  appStoreUrl,
  playStoreUrl,
}: SocialFeedLayoutProps) {
  return (
    <section className="grid grid-cols-1 gap-5 md:grid-cols-12 lg:gap-6">
      <div className="hidden md:col-span-3 md:block xl:col-span-2">
        <div className="md:sticky md:top-24 md:h-fit">
          <CommunityRail communities={landingData.communities} />
        </div>
      </div>

      <div className="space-y-4 md:col-span-9 lg:col-span-6 xl:col-span-7">
        <PostComposerCard
          communities={landingData.communities.map((community) => ({
            id: community.id,
            title: community.title,
          }))}
        />
        <FeaturedPostsSection posts={landingData.posts} />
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
