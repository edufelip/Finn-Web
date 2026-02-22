import Link from 'next/link';
import type { LandingFeedScope } from '../../../../lib/landing/feed-scope';
import { buildLandingFeedHref } from '../../../../lib/landing/sort-landing-posts';
import type { LandingPostSortMode } from '../../../../lib/landing/sort-landing-posts';

type FeedSortTabsProps = {
  searchQuery: string;
  sortMode: LandingPostSortMode;
  feedScope: LandingFeedScope | null;
};

const SORT_TABS: Array<{ value: LandingPostSortMode; label: string }> = [
  { value: 'hot', label: 'Hot' },
  { value: 'new', label: 'New' },
  { value: 'top', label: 'Top' },
];

export default function FeedSortTabs({ searchQuery, sortMode, feedScope }: FeedSortTabsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 pb-0.5">
      {SORT_TABS.map((tab) => {
        const isActive = sortMode === tab.value;
        return (
          <Link
            key={tab.value}
            href={buildLandingFeedHref({ searchQuery, sortMode: tab.value, feedScope })}
            aria-current={isActive ? 'page' : undefined}
            className={`rounded-full px-4 py-1.5 text-[13px] transition ${
              isActive
                ? 'border border-[color:var(--outline)] bg-[color:var(--surface)] font-semibold text-[color:var(--foreground)]'
                : 'font-medium text-[color:var(--muted)] hover:bg-[color:var(--surface)]'
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
