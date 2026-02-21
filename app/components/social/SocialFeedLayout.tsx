import FeaturedPostsSection from '../landing/FeaturedPostsSection';
import type { LandingData } from '../../../lib/landing/types';
import CommunityRail from './CommunityRail';
import FeedInsightsRail from './FeedInsightsRail';
import PostComposerCard from './PostComposerCard';

type SocialFeedLayoutProps = {
  landingData: LandingData;
};

export default function SocialFeedLayout({ landingData }: SocialFeedLayoutProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-[17rem,minmax(0,1fr),20rem]">
      <div className="lg:sticky lg:top-24 lg:h-fit">
        <CommunityRail communities={landingData.communities} />
      </div>

      <div className="space-y-5">
        <PostComposerCard
          communities={landingData.communities.map((community) => ({
            id: community.id,
            title: community.title,
          }))}
        />
        <FeaturedPostsSection posts={landingData.posts} />
      </div>

      <div className="lg:sticky lg:top-24 lg:h-fit">
        <FeedInsightsRail landingData={landingData} />
      </div>
    </section>
  );
}
