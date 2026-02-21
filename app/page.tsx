import { APP_STORE_URL, PLAY_STORE_URL } from '../store-links';
import { getLandingData } from '../lib/landing/get-landing-data';
import MotionToggle from './components/MotionToggle';
import FeaturedCommunitiesSection from './components/landing/FeaturedCommunitiesSection';
import FeaturedPostsSection from './components/landing/FeaturedPostsSection';
import LandingHero from './components/landing/LandingHero';
import LandingStatusNote from './components/landing/LandingStatusNote';
import LandingTopicStrip from './components/landing/LandingTopicStrip';

export const revalidate = 120;

export default async function Home() {
  const landingData = await getLandingData();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[color:var(--background)]">
      <div className="pointer-events-none fixed inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at top, rgba(68, 162, 214, 0.22) 0%, rgba(68, 162, 214, 0) 62%)',
          }}
        />
        <div className="bg-blob blob-one -top-32 right-[-8rem] h-[28rem] w-[28rem] bg-[radial-gradient(circle_at_center,_rgba(68,162,214,0.45),_rgba(255,255,255,0))]" />
        <div className="bg-blob blob-two bottom-[-10rem] left-[-6rem] h-[26rem] w-[26rem] bg-[radial-gradient(circle_at_center,_rgba(15,118,110,0.35),_rgba(255,255,255,0))]" />
        <div className="bg-blob blob-three left-[48%] top-1/3 h-[18rem] w-[18rem] bg-[radial-gradient(circle_at_center,_rgba(124,58,237,0.28),_rgba(255,255,255,0))]" />
        <div className="bg-blob blob-four right-[10%] top-[55%] h-[20rem] w-[20rem] bg-[radial-gradient(circle_at_center,_rgba(68,162,214,0.25),_rgba(255,255,255,0))]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-20 pt-16 md:px-12 md:pt-24">
        <LandingHero appStoreUrl={APP_STORE_URL} playStoreUrl={PLAY_STORE_URL} />
        <LandingStatusNote status={landingData.status} diagnostics={landingData.diagnostics} />
        <LandingTopicStrip topics={landingData.topics} />
        <FeaturedCommunitiesSection communities={landingData.communities} />
        <FeaturedPostsSection posts={landingData.posts} />
      </div>
      <MotionToggle />
    </main>
  );
}
