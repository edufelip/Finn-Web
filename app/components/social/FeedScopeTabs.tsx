'use client';

import Link from 'next/link';
import type { LandingFeedScope } from '../../../lib/landing/feed-scope';
import { buildLandingFeedHref } from '../../../lib/landing/sort-landing-posts';
import type { LandingPostSortMode } from '../../../lib/landing/sort-landing-posts';

type FeedScopeTabsProps = {
  activeScope: LandingFeedScope;
  searchQuery: string;
  sortMode: LandingPostSortMode;
};

const FEED_SCOPE_OPTIONS: Array<{ value: LandingFeedScope; label: string }> = [
  { value: 'following', label: 'Following' },
  { value: 'explore', label: 'Explore all' },
];

export default function FeedScopeTabs({ activeScope, searchQuery, sortMode }: FeedScopeTabsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 pb-0.5">
      {FEED_SCOPE_OPTIONS.map((option) => {
        const isActive = option.value === activeScope;
        return (
          <Link
            key={option.value}
            href={buildLandingFeedHref({
              searchQuery,
              sortMode,
              feedScope: option.value,
            })}
            aria-current={isActive ? 'page' : undefined}
            className={`rounded-full px-4 py-1.5 text-[13px] transition ${
              isActive
                ? 'border border-[color:var(--outline)] bg-[color:var(--surface)] font-semibold text-[color:var(--foreground)]'
                : 'font-medium text-[color:var(--muted)] hover:bg-[color:var(--surface)]'
            }`}
          >
            {option.label}
          </Link>
        );
      })}
    </div>
  );
}
