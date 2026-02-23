'use client';

import type { FocusEvent, FormEvent } from 'react';
import { useEffect, useId, useState } from 'react';
import type { LandingFeedScope } from '../../../lib/landing/feed-scope';
import type { LandingPostSortMode } from '../../../lib/landing/sort-landing-posts';
import type { SearchSuggestion, SearchSuggestionCandidate } from '../../../lib/search/types';
import SearchSuggestionsPopover from './search/SearchSuggestionsPopover';
import useToolbarSearchSubmit from './search/useToolbarSearchSubmit';
import useToolbarSearchTypeahead from './search/useToolbarSearchTypeahead';

type ToolbarSearchFormProps = {
  initialQuery: string;
  initialSortMode: LandingPostSortMode;
  initialFeedScope: LandingFeedScope | null;
  searchCandidates: SearchSuggestionCandidate[];
};

export default function ToolbarSearchForm({
  initialQuery,
  initialSortMode,
  initialFeedScope,
  searchCandidates,
}: ToolbarSearchFormProps) {
  const listboxId = useId();
  const [query, setQuery] = useState(initialQuery);
  const {
    suggestions,
    isOpen,
    activeIndex,
    isShowingRecent,
    open,
    close,
    setActiveIndex,
    handleKeyDown,
    rememberQuery,
    clearRecent,
  } = useToolbarSearchTypeahead({
    query,
    candidates: searchCandidates,
  });
  const { isPending, submitSearch } = useToolbarSearchSubmit({
    initialSortMode,
    initialFeedScope,
    rememberQuery,
    closeSuggestions: close,
  });
  const hasSuggestions = suggestions.length > 0;
  const isPopoverOpen = isOpen && hasSuggestions;

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitSearch(query);
  }

  return (
    <form
      action="/"
      method="get"
      onSubmit={handleSubmit}
      className="relative min-w-0 flex-1"
      onBlur={(event: FocusEvent<HTMLFormElement>) => {
        const nextTarget = event.relatedTarget as Node | null;
        if (!nextTarget || !event.currentTarget.contains(nextTarget)) {
          close();
        }
      }}
    >
      {initialSortMode !== 'hot' ? <input type="hidden" name="sort" value={initialSortMode} /> : null}
      {initialFeedScope ? <input type="hidden" name="feed" value={initialFeedScope} /> : null}
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--muted)]">
        Search
      </span>
      <input
        type="search"
        name="q"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onFocus={open}
        onKeyDown={(event) => {
          const selectedSuggestion = handleKeyDown(event);
          if (!selectedSuggestion) {
            return;
          }

          setQuery(selectedSuggestion.query);
          submitSearch(selectedSuggestion.query);
        }}
        placeholder="Find communities, topics, and posts"
        autoComplete="off"
        role="combobox"
        aria-expanded={isPopoverOpen}
        aria-controls={isPopoverOpen ? listboxId : undefined}
        aria-activedescendant={
          isPopoverOpen && activeIndex >= 0
            ? `${listboxId}-option-${activeIndex}`
            : undefined
        }
        className="h-10 w-full rounded-full border border-transparent bg-[color:var(--background)] pl-24 pr-16 text-[13px] text-[color:var(--foreground)] shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] outline-none transition placeholder:text-[color:var(--muted)]/80 focus:border-[color:var(--primary)] focus:bg-[color:var(--surface)]"
      />
      <button
        type="submit"
        className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-[color:var(--surface)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[color:var(--foreground)] transition hover:border-[color:var(--primary)] disabled:cursor-not-allowed disabled:opacity-70"
        disabled={isPending}
      >
        Go
      </button>
      {isPopoverOpen ? (
        <SearchSuggestionsPopover
          listboxId={listboxId}
          suggestions={suggestions}
          activeIndex={activeIndex}
          isShowingRecent={isShowingRecent}
          onHighlight={setActiveIndex}
          onClearRecent={clearRecent}
          onSelect={(suggestion: SearchSuggestion) => {
            setQuery(suggestion.query);
            submitSearch(suggestion.query);
          }}
        />
      ) : null}
    </form>
  );
}
