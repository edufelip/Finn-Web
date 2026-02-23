'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useTransition } from 'react';
import type { LandingFeedScope } from '../../../../lib/landing/feed-scope';
import { normalizeSearchQuery } from '../../../../lib/landing/filter-landing-data';
import { buildLandingFeedHref } from '../../../../lib/landing/sort-landing-posts';
import type { LandingPostSortMode } from '../../../../lib/landing/sort-landing-posts';

type UseToolbarSearchSubmitInput = {
  initialSortMode: LandingPostSortMode;
  initialFeedScope: LandingFeedScope | null;
  rememberQuery: (query: string) => void;
  closeSuggestions: () => void;
};

type UseToolbarSearchSubmitResult = {
  isPending: boolean;
  submitSearch: (rawQuery: string) => void;
};

export default function useToolbarSearchSubmit({
  initialSortMode,
  initialFeedScope,
  rememberQuery,
  closeSuggestions,
}: UseToolbarSearchSubmitInput): UseToolbarSearchSubmitResult {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const submitSearch = useCallback(
    (rawQuery: string) => {
      const normalized = normalizeSearchQuery(rawQuery);
      if (normalized) {
        rememberQuery(normalized);
      }

      const href = buildLandingFeedHref({
        searchQuery: normalized,
        sortMode: initialSortMode,
        feedScope: initialFeedScope,
      });

      startTransition(() => {
        router.push(href);
      });

      closeSuggestions();
    },
    [closeSuggestions, initialFeedScope, initialSortMode, rememberQuery, router]
  );

  return {
    isPending,
    submitSearch,
  };
}
