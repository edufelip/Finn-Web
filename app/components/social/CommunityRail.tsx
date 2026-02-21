import Link from 'next/link';
import type { LandingCommunity } from '../../../lib/landing/types';

type CommunityRailProps = {
  communities: LandingCommunity[];
};

const PRIMARY_LINKS = [
  { href: '/', label: 'Home', title: 'Main feed' },
  { href: '#composer', label: 'Compose', title: 'Create a post' },
  { href: '#topics', label: 'Topics', title: 'Explore themes' },
  { href: '#pulse', label: 'Pulse', title: 'Feed stats' },
] as const;

function statsLabel(community: LandingCommunity): string {
  return `${community.subscribersCount} members`;
}

export default function CommunityRail({ communities }: CommunityRailProps) {
  if (!communities.length) {
    return null;
  }

  return (
    <aside className="space-y-3.5">
      <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.06)] sm:p-3 2xl:p-3.5">
        <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
          Navigation
        </p>
        <nav className="space-y-1">
          {PRIMARY_LINKS.map((link, index) => (
            link.href.startsWith('/') ? (
              <Link
                key={link.label}
                href={link.href}
                title={link.title}
                className={`flex items-center justify-between rounded-xl px-3 py-1.5 text-[13px] font-semibold leading-[1.35] transition 2xl:py-2 2xl:leading-[1.45] ${
                  index === 0
                    ? 'bg-[color:var(--primary)]/12 text-[color:var(--primary)]'
                    : 'text-[color:var(--foreground)] hover:bg-[color:var(--background)]'
                }`}
              >
                <span>{link.label}</span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[color:var(--muted)]">
                  Open
                </span>
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                title={link.title}
                className={`flex items-center justify-between rounded-xl px-3 py-1.5 text-[13px] font-semibold leading-[1.35] transition 2xl:py-2 2xl:leading-[1.45] ${
                  index === 0
                    ? 'bg-[color:var(--primary)]/12 text-[color:var(--primary)]'
                    : 'text-[color:var(--foreground)] hover:bg-[color:var(--background)]'
                }`}
              >
                <span>{link.label}</span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[color:var(--muted)]">
                  Open
                </span>
              </a>
            )
          ))}
        </nav>
      </section>

      <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.06)] sm:p-4 2xl:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
            Communities
          </h2>
          <span className="text-xs text-[color:var(--muted)]">{communities.length}</span>
        </div>

        <div className="space-y-2">
          {communities.slice(0, 8).map((community) => (
            <Link
              key={community.id}
              href={`/r/${community.slug}`}
              className="group flex items-center gap-2.5 rounded-xl border border-transparent px-2 py-1.5 transition hover:border-[color:var(--outline)] hover:bg-[color:var(--background)] 2xl:py-2"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[color:var(--primary)]/15 text-xs font-semibold text-[color:var(--foreground)]">
                {community.title.slice(0, 1).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="line-clamp-1 text-[13px] font-semibold leading-[1.35] text-[color:var(--foreground)] 2xl:leading-[1.45]">
                  r/{community.slug.replace(/^\d+-/, '')}
                </p>
                <p className="text-xs leading-[1.35] text-[color:var(--muted)] 2xl:leading-[1.45]">
                  {statsLabel(community)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-2.5 text-xs leading-[1.45] text-[color:var(--muted)] shadow-[0_1px_2px_rgba(15,23,42,0.06)] sm:p-3 2xl:p-3.5 2xl:leading-[1.55]">
        Stay constructive, cite sources, and prioritize signal.
      </section>
    </aside>
  );
}
