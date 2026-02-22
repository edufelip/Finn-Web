'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState, useTransition } from 'react';
import type { LandingFeedScope } from '../../../lib/landing/feed-scope';
import { buildLandingFeedHref } from '../../../lib/landing/sort-landing-posts';
import type { LandingPostSortMode } from '../../../lib/landing/sort-landing-posts';

type ToolbarSearchFormProps = {
  initialQuery: string;
  initialSortMode: LandingPostSortMode;
  initialFeedScope: LandingFeedScope | null;
};

export default function ToolbarSearchForm({
  initialQuery,
  initialSortMode,
  initialFeedScope,
}: ToolbarSearchFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const href = buildLandingFeedHref({
      searchQuery: query,
      sortMode: initialSortMode,
      feedScope: initialFeedScope,
    });

    startTransition(() => {
      router.push(href);
    });
  }

  return (
    <form action="/" method="get" onSubmit={handleSubmit} className="relative min-w-0 flex-1">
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
        placeholder="Find communities, topics, and posts"
        className="h-10 w-full rounded-full border border-transparent bg-[color:var(--background)] pl-24 pr-16 text-[13px] text-[color:var(--foreground)] shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] outline-none transition placeholder:text-[color:var(--muted)]/80 focus:border-[color:var(--primary)] focus:bg-[color:var(--surface)]"
      />
      <button
        type="submit"
        className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-[color:var(--surface)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[color:var(--foreground)] transition hover:border-[color:var(--primary)] disabled:cursor-not-allowed disabled:opacity-70"
        disabled={isPending}
      >
        Go
      </button>
    </form>
  );
}
