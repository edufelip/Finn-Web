import Link from 'next/link';
import type { LandingCommunity } from '../../../lib/landing/types';

type CommunityRailProps = {
  communities: LandingCommunity[];
};

function statsLabel(community: LandingCommunity): string {
  return `${community.subscribersCount} members`;
}

export default function CommunityRail({ communities }: CommunityRailProps) {
  if (!communities.length) {
    return null;
  }

  return (
    <aside className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-[0_14px_32px_rgba(15,23,42,0.08)] backdrop-blur">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[color:var(--muted)]">
          Communities
        </h2>
        <span className="text-xs text-[color:var(--muted)]">{communities.length}</span>
      </div>

      <div className="space-y-2">
        {communities.map((community) => (
          <Link
            key={community.id}
            href={`/r/${community.slug}`}
            className="block rounded-xl border border-transparent px-3 py-2 transition hover:border-[color:var(--outline)] hover:bg-white"
          >
            <p className="line-clamp-1 text-sm font-semibold text-[color:var(--foreground)]">
              r/{community.slug.replace(/^\d+-/, '')}
            </p>
            <p className="text-xs text-[color:var(--muted)]">{statsLabel(community)}</p>
          </Link>
        ))}
      </div>
    </aside>
  );
}
