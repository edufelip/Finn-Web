import Image from 'next/image';
import Link from 'next/link';
import type { LandingCommunity } from '../../../lib/landing/types';

type FeaturedCommunitiesSectionProps = {
  communities: LandingCommunity[];
};

function CommunityImage({ imageUrl, title }: { imageUrl: string | null; title: string }) {
  if (!imageUrl) {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[color:var(--primary)]/15 text-sm font-semibold text-[color:var(--foreground)]">
        {title.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <Image
      src={imageUrl}
      alt={`${title} cover`}
      width={48}
      height={48}
      className="h-12 w-12 rounded-2xl object-cover"
    />
  );
}

function statsLabel(community: LandingCommunity): string {
  return `${community.subscribersCount} members · ${community.postsCount} posts`;
}

export default function FeaturedCommunitiesSection({ communities }: FeaturedCommunitiesSectionProps) {
  if (!communities.length) {
    return null;
  }

  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-[color:var(--foreground)]">Featured Communities</h2>
          <p className="text-sm text-[color:var(--muted)]">High-signal groups that are active right now.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {communities.map((community) => (
          <Link
            key={community.id}
            href={`/r/${community.slug}`}
            className="group rounded-3xl border border-white/60 bg-white/85 p-5 shadow-[0_20px_40px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_24px_52px_rgba(15,23,42,0.11)]"
          >
            <div className="mb-4 flex items-center gap-3">
              <CommunityImage imageUrl={community.imageUrl} title={community.title} />
              <div>
                <h3 className="line-clamp-1 text-lg font-semibold text-[color:var(--foreground)]">
                  {community.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">
                  {community.topicLabel ?? 'General'}
                </p>
              </div>
            </div>

            <p className="line-clamp-3 text-sm leading-relaxed text-[color:var(--muted)]">
              {community.description}
            </p>

            <p className="mt-4 text-xs font-medium text-[color:var(--foreground)]/80">
              {statsLabel(community)}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
