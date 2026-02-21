import LandingStatusNote from '../landing/LandingStatusNote';
import LandingTopicStrip from '../landing/LandingTopicStrip';
import type { LandingData } from '../../../lib/landing/types';

type FeedInsightsRailProps = {
  landingData: LandingData;
};

export default function FeedInsightsRail({ landingData }: FeedInsightsRailProps) {
  const totalLikes = landingData.posts.reduce((acc, post) => acc + post.likesCount, 0);
  const totalComments = landingData.posts.reduce((acc, post) => acc + post.commentsCount, 0);

  return (
    <aside className="space-y-4">
      <LandingTopicStrip topics={landingData.topics} />
      <LandingStatusNote status={landingData.status} diagnostics={landingData.diagnostics} />

      <section className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-[0_14px_32px_rgba(15,23,42,0.08)] backdrop-blur">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[color:var(--muted)]">
          Feed Pulse
        </h2>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl border border-[color:var(--outline)] bg-white px-2 py-3">
            <p className="text-lg font-semibold text-[color:var(--foreground)]">{landingData.posts.length}</p>
            <p className="text-xs text-[color:var(--muted)]">Posts</p>
          </div>
          <div className="rounded-xl border border-[color:var(--outline)] bg-white px-2 py-3">
            <p className="text-lg font-semibold text-[color:var(--foreground)]">{totalLikes}</p>
            <p className="text-xs text-[color:var(--muted)]">Likes</p>
          </div>
          <div className="rounded-xl border border-[color:var(--outline)] bg-white px-2 py-3">
            <p className="text-lg font-semibold text-[color:var(--foreground)]">{totalComments}</p>
            <p className="text-xs text-[color:var(--muted)]">Comments</p>
          </div>
        </div>
      </section>
    </aside>
  );
}
