import { APP_STORE_URL, PLAY_STORE_URL } from '../../store-links';
import { normalizeLandingFeedScope } from '../../lib/landing/feed-scope';
import { filterLandingDataByQuery, normalizeSearchQuery } from '../../lib/landing/filter-landing-data';
import { getLandingData } from '../../lib/landing/get-landing-data';
import { normalizeLandingPostSort, sortLandingPosts } from '../../lib/landing/sort-landing-posts';
import { buildLandingSearchCandidates } from '../../lib/search/build-suggestions';
import Link from 'next/link';
import LandingAuthProvider from '../components/auth/LandingAuthProvider';
import LandingHero from '../components/landing/LandingHero';
import SocialFeedLayout from '../components/social/SocialFeedLayout';

export const dynamic = 'force-dynamic';

type HomePageProps = {
  searchParams?: Promise<{
    q?: string | string[];
    sort?: string | string[];
    feed?: string | string[];
  }>;
};

export default async function Home({ searchParams }: HomePageProps) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const searchQuery = normalizeSearchQuery(resolvedSearchParams.q);
  const sortMode = normalizeLandingPostSort(resolvedSearchParams.sort);
  const feedScope = normalizeLandingFeedScope(resolvedSearchParams.feed);
  const landingData = await getLandingData();
  const searchCandidates = buildLandingSearchCandidates(landingData);
  const filteredLandingData = filterLandingDataByQuery(landingData, searchQuery);
  const sortedLandingData = {
    ...filteredLandingData,
    posts: sortLandingPosts(filteredLandingData.posts, sortMode),
  };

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
        <LandingAuthProvider>
          <LandingHero
            appStoreUrl={APP_STORE_URL}
            playStoreUrl={PLAY_STORE_URL}
            searchQuery={searchQuery}
            sortMode={sortMode}
            feedScope={feedScope}
            searchCandidates={searchCandidates}
          />
          <div className="mx-auto w-full max-w-[100rem] px-4 pb-24 pt-5 sm:px-6 lg:pt-7">
            <SocialFeedLayout
              landingData={sortedLandingData}
              appStoreUrl={APP_STORE_URL}
              playStoreUrl={PLAY_STORE_URL}
              searchQuery={searchQuery}
              sortMode={sortMode}
              feedScope={feedScope}
            />
          </div>
        </LandingAuthProvider>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[color:var(--outline)] bg-[color:var(--surface)] px-2 py-2 md:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-5 items-end text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-[color:var(--muted)]">
          <Link href="/" className="rounded-lg px-1 py-1 text-[color:var(--primary)]">
            Home
          </Link>
          <a href="#topics" className="rounded-lg px-1 py-1">
            Topics
          </a>
          <a
            href="#composer"
            className="-mt-5 inline-flex h-12 w-12 items-center justify-center justify-self-center rounded-full bg-[color:var(--primary)] text-lg font-semibold text-white shadow-[0_16px_28px_rgba(15,23,42,0.25)]"
            aria-label="Create post"
          >
            +
          </a>
          <a href="#pulse" className="rounded-lg px-1 py-1">
            Pulse
          </a>
          <a href="#downloads" className="rounded-lg px-1 py-1">
            App
          </a>
        </div>
      </nav>

      <div className="h-14 md:hidden" />
    </main>
  );
}
