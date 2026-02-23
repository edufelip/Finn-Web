'use client';

import type { KeyboardEvent } from 'react';
import { useCallback, useMemo, useState } from 'react';
import { normalizeSearchQuery } from '../../../../lib/landing/filter-landing-data';
import { addRecentSearch, clearRecentSearches, readRecentSearches } from '../../../../lib/search/recent-searches';
import { rankSearchSuggestions } from '../../../../lib/search/rank-suggestions';
import {
  clampActiveSuggestionIndex,
  getNextSuggestionIndexOnArrowDown,
  getNextSuggestionIndexOnArrowUp,
  selectSuggestionOnEnter,
} from '../../../../lib/search/typeahead-navigation';
import type { RecentSearchEntry, SearchSuggestion, SearchSuggestionCandidate } from '../../../../lib/search/types';

type UseToolbarSearchTypeaheadInput = {
  query: string;
  candidates: SearchSuggestionCandidate[];
};

type UseToolbarSearchTypeaheadResult = {
  suggestions: SearchSuggestion[];
  isOpen: boolean;
  activeIndex: number;
  isShowingRecent: boolean;
  open: () => void;
  close: () => void;
  setActiveIndex: (index: number) => void;
  handleKeyDown: (event: KeyboardEvent<HTMLInputElement>) => SearchSuggestion | null;
  rememberQuery: (query: string) => void;
  clearRecent: () => void;
};

function mapRecentEntriesToSuggestions(entries: RecentSearchEntry[]): SearchSuggestion[] {
  return entries.map((entry) => ({
    id: `recent-${entry.query.toLowerCase()}`,
    kind: 'recent',
    label: entry.query,
    query: entry.query,
    hint: 'Recent',
  }));
}

export default function useToolbarSearchTypeahead({
  query,
  candidates,
}: UseToolbarSearchTypeaheadInput): UseToolbarSearchTypeaheadResult {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [recentEntries, setRecentEntries] = useState<RecentSearchEntry[]>(() => {
    if (typeof window === 'undefined') {
      return [];
    }

    return readRecentSearches(window.localStorage);
  });
  const normalizedQuery = normalizeSearchQuery(query);

  const liveSuggestions = useMemo(
    () => rankSearchSuggestions(candidates, normalizedQuery),
    [candidates, normalizedQuery]
  );

  const suggestions = useMemo(() => {
    if (normalizedQuery) {
      return liveSuggestions;
    }

    return mapRecentEntriesToSuggestions(recentEntries);
  }, [liveSuggestions, normalizedQuery, recentEntries]);
  const boundedActiveIndex = clampActiveSuggestionIndex(activeIndex, suggestions.length);

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setActiveIndex(-1);
  }, []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>): SearchSuggestion | null => {
      if (!suggestions.length) {
        return null;
      }

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setIsOpen(true);
        setActiveIndex((current) => getNextSuggestionIndexOnArrowDown(current, suggestions.length));
        return null;
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setIsOpen(true);
        setActiveIndex((current) => getNextSuggestionIndexOnArrowUp(current, suggestions.length));
        return null;
      }

      if (event.key === 'Escape') {
        close();
        return null;
      }

      if (event.key === 'Enter' && isOpen && boundedActiveIndex >= 0) {
        event.preventDefault();
        return selectSuggestionOnEnter(isOpen, boundedActiveIndex, suggestions);
      }

      return null;
    },
    [boundedActiveIndex, close, isOpen, suggestions]
  );

  const rememberQuery = useCallback((rawQuery: string) => {
    if (typeof window === 'undefined') {
      return;
    }

    const normalized = normalizeSearchQuery(rawQuery);
    if (!normalized) {
      return;
    }

    setRecentEntries(addRecentSearch(window.localStorage, normalized));
  }, []);

  const clearRecent = useCallback(() => {
    if (typeof window === 'undefined') {
      return;
    }

    clearRecentSearches(window.localStorage);
    setRecentEntries([]);
  }, []);

  return {
    suggestions,
    isOpen,
    activeIndex: boundedActiveIndex,
    isShowingRecent: !normalizedQuery,
    open,
    close,
    setActiveIndex,
    handleKeyDown,
    rememberQuery,
    clearRecent,
  };
}
