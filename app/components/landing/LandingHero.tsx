import Image from 'next/image';
import Link from 'next/link';
import ThemeToggle from '../ThemeToggle';
import ToolbarSearchForm from './ToolbarSearchForm';
import LandingAuthTrigger from './LandingAuthTrigger';
import { brand } from '../../../brand';
import type { LandingFeedScope } from '../../../lib/landing/feed-scope';
import { buildLandingFeedHref } from '../../../lib/landing/sort-landing-posts';
import type { LandingPostSortMode } from '../../../lib/landing/sort-landing-posts';
import type { SearchSuggestionCandidate } from '../../../lib/search/types';

type LandingHeroProps = {
  appStoreUrl: string;
  playStoreUrl: string;
  searchQuery: string;
  sortMode: LandingPostSortMode;
  feedScope: LandingFeedScope | null;
  searchCandidates: SearchSuggestionCandidate[];
};

export default function LandingHero({
  appStoreUrl,
  playStoreUrl,
  searchQuery,
  sortMode,
  feedScope,
  searchCandidates,
}: LandingHeroProps) {
  const primaryStoreUrl = appStoreUrl || playStoreUrl;

  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--outline)] bg-[color:var(--surface)] shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
      <div className="mx-auto w-full max-w-[100rem] px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[color:var(--primary)] shadow-[0_3px_10px_rgba(31,127,224,0.35)]">
                <Image
                  src="/icon.png"
                  alt={`${brand.name} logo`}
                  width={24}
                  height={24}
                  priority
                  className="rounded-full"
                />
              </div>
              <div>
                <p className="text-[15px] font-semibold leading-none text-[color:var(--foreground)]">{brand.name}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted)]">Social feed</p>
              </div>
            </Link>
          </div>

          <div className="hidden w-full max-w-lg items-center gap-2 md:flex">
            <ToolbarSearchForm
              initialQuery={searchQuery}
              initialSortMode={sortMode}
              initialFeedScope={feedScope}
              searchCandidates={searchCandidates}
            />
            {searchQuery ? (
              <Link
                href={buildLandingFeedHref({ searchQuery: '', sortMode, feedScope })}
                className="shrink-0 rounded-full border border-[color:var(--outline)] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[color:var(--muted)] transition hover:border-[color:var(--primary)] hover:text-[color:var(--foreground)]"
              >
                Clear
              </Link>
            ) : null}
          </div>

          <div className="flex items-center gap-1.5">
            <a
              href="#composer"
              className="hidden rounded-full border border-[color:var(--outline)] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--foreground)] transition hover:border-[color:var(--primary)] sm:inline-flex"
            >
              Write
            </a>
            <LandingAuthTrigger />
            <ThemeToggle />
            {primaryStoreUrl ? (
              <a
                href={primaryStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[color:var(--primary)] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition hover:brightness-110"
              >
                Get app
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="cursor-not-allowed rounded-full bg-[color:var(--outline)] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80"
              >
                Get app
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-[color:var(--outline)]/70 px-4 py-2 md:hidden sm:px-6">
        <div className="mx-auto flex w-full max-w-[100rem] items-center gap-2">
          <ToolbarSearchForm
            initialQuery={searchQuery}
            initialSortMode={sortMode}
            initialFeedScope={feedScope}
            searchCandidates={searchCandidates}
          />
          {searchQuery ? (
            <Link
              href={buildLandingFeedHref({ searchQuery: '', sortMode, feedScope })}
              className="shrink-0 rounded-full border border-[color:var(--outline)] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[color:var(--muted)] transition hover:border-[color:var(--primary)] hover:text-[color:var(--foreground)]"
            >
              Clear
            </Link>
          ) : null}
        </div>
      </div>
    </header>
  );
}
