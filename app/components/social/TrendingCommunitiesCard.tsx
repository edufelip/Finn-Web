import Link from 'next/link';
import type { LandingCommunity } from '../../../lib/landing/types';

type TrendingCommunitiesCardProps = {
  communities: LandingCommunity[];
};

function communityInitials(title: string): string {
  return title
    .split(/\s+/)
    .slice(0, 2)
    .map((chunk) => chunk[0] ?? '')
    .join('')
    .toUpperCase();
}

export default function TrendingCommunitiesCard({ communities }: TrendingCommunitiesCardProps) {
  if (!communities.length) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.08)] sm:p-4 2xl:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-[13px] font-semibold text-[color:var(--foreground)]">Trending Communities</h2>
        <span className="text-[11px] text-[color:var(--muted)]">Now</span>
      </div>
      <div className="space-y-3">
        {communities.slice(0, 4).map((community) => (
          <div key={community.id} className="flex items-center justify-between gap-2">
            <Link href={`/r/${community.slug}`} className="flex min-w-0 items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[color:var(--primary)]/16 text-[11px] font-semibold text-[color:var(--foreground)]">
                {communityInitials(community.title)}
              </div>
              <div className="min-w-0">
                <p className="line-clamp-1 text-[13px] font-semibold leading-[1.35] text-[color:var(--foreground)] 2xl:leading-[1.45]">
                  {community.title}
                </p>
                <p className="text-[11px] leading-[1.35] text-[color:var(--muted)] 2xl:leading-[1.45]">
                  {community.subscribersCount} members
                </p>
              </div>
            </Link>
            <Link
              href={`/r/${community.slug}`}
              className="rounded-full bg-[color:var(--background)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[color:var(--primary)] transition hover:brightness-95"
            >
              Join
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
