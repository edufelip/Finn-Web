import LandingHeroSkeleton from '../components/landing/LandingHeroSkeleton';
import CommunityRailSkeleton from '../components/social/skeletons/CommunityRailSkeleton';
import ComposerCardSkeleton from '../components/social/skeletons/ComposerCardSkeleton';
import FeedInsightsRailSkeleton from '../components/social/skeletons/FeedInsightsRailSkeleton';
import FeedSkeletonList from '../components/social/skeletons/FeedSkeletonList';
import SkeletonBlock from '../components/ui/SkeletonBlock';

export default function Loading() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-[color:var(--background)]">
      <div className="pointer-events-none fixed inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, color-mix(in srgb, var(--primary) 7%, var(--background)) 0%, var(--background) 34%)',
          }}
        />
      </div>

      <div className="relative z-10">
        <LandingHeroSkeleton />

        <div className="mx-auto w-full max-w-[100rem] px-4 pb-24 pt-5 sm:px-6 lg:pt-7">
          <section className="grid grid-cols-1 gap-5 md:grid-cols-12 lg:gap-6">
            <div className="hidden md:col-span-3 md:block xl:col-span-2">
              <div className="md:sticky md:top-24 md:h-fit">
                <CommunityRailSkeleton />
              </div>
            </div>

            <div className="space-y-4 md:col-span-9 lg:col-span-6 xl:col-span-7">
              <ComposerCardSkeleton />
              <FeedSkeletonList count={3} />
            </div>

            <div className="md:col-span-12 lg:col-span-3">
              <div className="lg:sticky lg:top-24 lg:h-fit">
                <FeedInsightsRailSkeleton />
              </div>
            </div>
          </section>
        </div>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[color:var(--outline)] bg-[color:var(--surface)] px-2 py-2 md:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-5 items-end gap-2">
          <SkeletonBlock className="h-5 rounded-full" />
          <SkeletonBlock className="h-5 rounded-full" />
          <SkeletonBlock className="mx-auto h-12 w-12 rounded-full" />
          <SkeletonBlock className="h-5 rounded-full" />
          <SkeletonBlock className="h-5 rounded-full" />
        </div>
      </nav>

      <div className="h-14 md:hidden" />
    </main>
  );
}
