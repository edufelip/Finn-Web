'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { LandingFeedScope } from '../../../lib/landing/feed-scope';
import { buildLandingFeedHref } from '../../../lib/landing/sort-landing-posts';
import type { LandingPostSortMode } from '../../../lib/landing/sort-landing-posts';
import type { LandingPost } from '../../../lib/landing/types';

type FeaturedPostsSectionProps = {
  posts: LandingPost[];
  searchQuery: string;
  sortMode: LandingPostSortMode;
  feedScope: LandingFeedScope | null;
};

const SORT_TABS: Array<{ value: LandingPostSortMode; label: string }> = [
  { value: 'hot', label: 'Hot' },
  { value: 'new', label: 'New' },
  { value: 'top', label: 'Top' },
];

function Avatar({ imageUrl, label }: { imageUrl: string | null; label: string }) {
  if (!imageUrl) {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--secondary)]/15 text-xs font-semibold text-[color:var(--foreground)]">
        {label.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <Image
      src={imageUrl}
      alt={`${label} avatar`}
      width={36}
      height={36}
      className="h-9 w-9 rounded-full object-cover"
      loading="lazy"
    />
  );
}

function formatCount(value: number): string {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(value >= 10000 ? 0 : 1)}k`;
  }
  return String(value);
}

function formatDate(value: string | null): string {
  if (!value) {
    return 'just now';
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return 'just now';
  }

  const diffMs = Date.now() - date.getTime();
  const minute = 60_000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diffMs < hour) {
    const mins = Math.max(Math.round(diffMs / minute), 1);
    return `${mins}m ago`;
  }
  if (diffMs < day) {
    const hours = Math.max(Math.round(diffMs / hour), 1);
    return `${hours}h ago`;
  }
  if (diffMs < 7 * day) {
    const days = Math.max(Math.round(diffMs / day), 1);
    return `${days}d ago`;
  }

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export default function FeaturedPostsSection({
  posts,
  searchQuery,
  sortMode,
  feedScope,
}: FeaturedPostsSectionProps) {
  if (!posts.length) {
    if (searchQuery) {
      return (
        <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.08)]">
          <p className="text-sm font-semibold text-[color:var(--foreground)]">
            No posts match &quot;{searchQuery}&quot;.
          </p>
          <p className="mt-1 text-xs text-[color:var(--muted)]">
            Try fewer words or search by community title.
          </p>
        </section>
      );
    }
    return null;
  }

  return (
    <section className="space-y-3.5">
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

      <div className="space-y-3.5">
        {posts.map((post) => (
          <article
            key={post.id}
            className="overflow-hidden rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] shadow-[0_1px_2px_rgba(15,23,42,0.08)] transition hover:shadow-[0_8px_18px_rgba(15,23,42,0.12)]"
          >
            <div className="p-3.5 sm:p-4 2xl:p-5">
              <div className="mb-2.5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link
                    href={`/r/${post.communitySlug}`}
                    className="line-clamp-1 text-[13px] font-semibold text-[color:var(--foreground)] transition hover:text-[color:var(--primary)]"
                  >
                    {post.communityTitle}
                  </Link>
                  <p className="text-[11px] leading-[1.35] text-[color:var(--muted)] 2xl:leading-[1.45]">
                    Posted by {post.userName} · {formatDate(post.createdAt)}
                  </p>
                </div>
                <span className="rounded-full border border-[color:var(--outline)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--muted)]">
                  Public
                </span>
              </div>

              <Link href={`/post/${post.slug}`} className="group block">
                <p className="text-[15px] leading-[1.52] text-[color:var(--foreground)] transition group-hover:text-[color:var(--primary)] 2xl:leading-[1.65]">
                  {post.content}
                </p>
              </Link>

              {post.imageUrl ? (
                <Link href={`/post/${post.slug}`} className="mt-3 block 2xl:mt-4">
                  <div className="relative h-48 overflow-hidden rounded-xl border border-[color:var(--outline)] bg-[color:var(--background)]">
                    <Image
                      src={post.imageUrl}
                      alt="Post media preview"
                      fill
                      sizes="(max-width: 768px) 100vw, 640px"
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                </Link>
              ) : null}

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[color:var(--outline)]/80 pt-2.5 2xl:pt-3.5">
                <div className="flex items-center gap-2">
                  <Avatar imageUrl={post.userPhotoUrl} label={post.userName} />
                  <span className="text-[13px] text-[color:var(--muted)]">{post.userName}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold">
                  <Link
                    href={`/post/${post.slug}`}
                    className="rounded-full border border-[color:var(--outline)] bg-[color:var(--background)] px-3 py-1.5 text-[11px] font-semibold text-[color:var(--foreground)] transition hover:border-[color:var(--primary)]"
                  >
                    Vote {formatCount(post.likesCount)}
                  </Link>
                  <Link
                    href={`/post/${post.slug}`}
                    className="rounded-full border border-[color:var(--outline)] bg-[color:var(--background)] px-3 py-1.5 text-[11px] font-semibold text-[color:var(--foreground)] transition hover:border-[color:var(--primary)]"
                  >
                    Replies {formatCount(post.commentsCount)}
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
