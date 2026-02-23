'use client';

import type { SearchSuggestion } from '../../../../lib/search/types';

type SearchSuggestionsPopoverProps = {
  listboxId: string;
  suggestions: SearchSuggestion[];
  activeIndex: number;
  isShowingRecent: boolean;
  onSelect: (suggestion: SearchSuggestion) => void;
  onHighlight: (index: number) => void;
  onClearRecent: () => void;
};

function leadingTokenForSuggestion(suggestion: SearchSuggestion): string {
  if (suggestion.kind === 'community') {
    return 'r/';
  }

  if (suggestion.kind === 'topic') {
    return '#';
  }

  if (suggestion.kind === 'author') {
    return '@';
  }

  return '↺';
}

export default function SearchSuggestionsPopover({
  listboxId,
  suggestions,
  activeIndex,
  isShowingRecent,
  onSelect,
  onHighlight,
  onClearRecent,
}: SearchSuggestionsPopoverProps) {
  if (!suggestions.length) {
    return null;
  }

  return (
    <div className="absolute left-0 right-0 top-[calc(100%+0.45rem)] z-30 overflow-hidden rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] shadow-[0_20px_34px_rgba(15,23,42,0.17)]">
      <div className="flex items-center justify-between border-b border-[color:var(--outline)]/70 px-3 py-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--muted)]">
          {isShowingRecent ? 'Recent searches' : 'Suggestions'}
        </p>
        {isShowingRecent ? (
          <button
            type="button"
            className="rounded-full px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[color:var(--muted)] transition hover:bg-[color:var(--background)] hover:text-[color:var(--foreground)]"
            onMouseDown={(event) => event.preventDefault()}
            onClick={onClearRecent}
          >
            Clear
          </button>
        ) : null}
      </div>

      <ul id={listboxId} role="listbox" className="max-h-72 overflow-y-auto py-1.5">
        {suggestions.map((suggestion, index) => {
          const isActive = index === activeIndex;

          return (
            <li key={suggestion.id} role="presentation">
              <button
                id={`${listboxId}-option-${index}`}
                type="button"
                role="option"
                aria-selected={isActive}
                className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left transition ${
                  isActive
                    ? 'bg-[color:var(--background)] text-[color:var(--foreground)]'
                    : 'text-[color:var(--foreground)] hover:bg-[color:var(--background)]'
                }`}
                onMouseEnter={() => onHighlight(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => onSelect(suggestion)}
              >
                <div className="min-w-0 flex items-center gap-2">
                  <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[color:var(--background)] px-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[color:var(--muted)]">
                    {leadingTokenForSuggestion(suggestion)}
                  </span>
                  <span className="truncate text-[13px]">{suggestion.label}</span>
                </div>
                <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.1em] text-[color:var(--muted)]">
                  {suggestion.hint}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
