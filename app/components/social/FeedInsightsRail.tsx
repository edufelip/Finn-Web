import FeedDownloadCard from './FeedDownloadCard';
import FeedPulseCard from './FeedPulseCard';
import TrendingCommunitiesCard from './TrendingCommunitiesCard';
import LandingStatusNote from '../landing/LandingStatusNote';
import LandingTopicStrip from '../landing/LandingTopicStrip';
import type { LandingCommunity, LandingData } from '../../../lib/landing/types';

type FeedInsightsRailProps = {
  landingData: LandingData;
  communities: LandingCommunity[];
  appStoreUrl: string;
  playStoreUrl: string;
  withAnchors?: boolean;
};

export default function FeedInsightsRail({
  landingData,
  communities,
  appStoreUrl,
  playStoreUrl,
  withAnchors = false,
}: FeedInsightsRailProps) {
  const totalLikes = landingData.posts.reduce((acc, post) => acc + post.likesCount, 0);
  const totalComments = landingData.posts.reduce((acc, post) => acc + post.commentsCount, 0);
  const downloadsId = withAnchors ? 'downloads' : undefined;
  const topicsId = withAnchors ? 'topics' : undefined;
  const pulseId = withAnchors ? 'pulse' : undefined;

  return (
    <aside className="space-y-3.5">
      <FeedDownloadCard id={downloadsId} appStoreUrl={appStoreUrl} playStoreUrl={playStoreUrl} />

      <TrendingCommunitiesCard communities={communities} />

      <div id={topicsId}>
        <LandingTopicStrip topics={landingData.topics} />
      </div>

      <FeedPulseCard
        id={pulseId}
        postsCount={landingData.posts.length}
        totalLikes={totalLikes}
        totalComments={totalComments}
      />

      <LandingStatusNote status={landingData.status} diagnostics={landingData.diagnostics} />
    </aside>
  );
}
