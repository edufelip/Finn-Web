'use client';

import type { LandingFeedScope } from '../../../lib/landing/feed-scope';
import type { LandingFeedEmptyState, LandingEmptyAction } from '../../../lib/landing/feed-empty-state';
import { buildLandingFeedHref } from '../../../lib/landing/sort-landing-posts';
import type { LandingPostSortMode } from '../../../lib/landing/sort-landing-posts';
import Link from 'next/link';

type FeedEmptyStateCardProps = {
  state: LandingFeedEmptyState;
  sortMode: LandingPostSortMode;
  feedScope: LandingFeedScope | null;
  isAuthenticated: boolean;
};

function assertNever(value: never): never {
  throw new Error(`Unhandled landing empty action: ${String(value)}`);
}

function actionLabel(action: LandingEmptyAction): string {
  switch (action) {
    case 'follow_communities':
      return 'Follow communities';
    case 'clear_filter':
      return 'Clear filter';
    case 'explore_topics':
      return 'Explore topics';
    case 'explore_all':
      return 'Explore all';
    default:
      return assertNever(action);
  }
}

function actionHref(
  action: LandingEmptyAction,
  sortMode: LandingPostSortMode,
  feedScope: LandingFeedScope | null,
  isAuthenticated: boolean
): string {
  switch (action) {
    case 'follow_communities': {
      const targetScope = feedScope ?? (isAuthenticated ? 'following' : 'explore');
      return `${buildLandingFeedHref({ searchQuery: '', sortMode, feedScope: targetScope })}#composer`;
    }
    case 'clear_filter':
      return buildLandingFeedHref({ searchQuery: '', sortMode, feedScope });
    case 'explore_topics':
      return `${buildLandingFeedHref({ searchQuery: '', sortMode, feedScope })}#topics`;
    case 'explore_all':
      return buildLandingFeedHref({ searchQuery: '', sortMode, feedScope: 'explore' });
    default:
      return assertNever(action);
  }
}

export default function FeedEmptyStateCard({
  state,
  sortMode,
  feedScope,
  isAuthenticated,
}: FeedEmptyStateCardProps) {
  return (
    <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.08)]">
      <p className="text-sm font-semibold text-[color:var(--foreground)]">{state.title}</p>
      <p className="mt-1 text-xs text-[color:var(--muted)]">{state.description}</p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {state.actions.map((action, index) => {
          const label = actionLabel(action);
          const href = actionHref(action, sortMode, feedScope, isAuthenticated);
          const isPrimary = index === 0;

          return (
            <Link
              key={action}
              href={href}
              className={`inline-flex rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition ${
                isPrimary
                  ? 'bg-[color:var(--primary)] text-white hover:brightness-110'
                  : 'border border-[color:var(--outline)] text-[color:var(--foreground)] hover:border-[color:var(--primary)]'
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
