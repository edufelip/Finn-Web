import Image from 'next/image';
import Link from 'next/link';
import type { LandingPost } from '../../../lib/landing/types';

type FeaturedPostsSectionProps = {
  posts: LandingPost[];
};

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
    />
  );
}

function formatDate(value: string | null): string {
  if (!value) {
    return 'recently';
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return 'recently';
  }
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export default function FeaturedPostsSection({ posts }: FeaturedPostsSectionProps) {
  if (!posts.length) {
    return null;
  }

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold text-[color:var(--foreground)]">Featured Posts</h2>
        <p className="text-sm text-[color:var(--muted)]">
          Popular conversations across Finn communities.
        </p>
      </div>

      <div className="grid gap-4">
        {posts.map((post) => (
          <article
            key={post.id}
            className="rounded-3xl border border-white/60 bg-white/85 p-5 shadow-[0_20px_40px_rgba(15,23,42,0.06)]"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <Link
                href={`/r/${post.communitySlug}`}
                className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted)] transition hover:text-[color:var(--foreground)]"
              >
                {post.communityTitle}
              </Link>
              <span className="text-xs text-[color:var(--muted)]">{formatDate(post.createdAt)}</span>
            </div>

            <Link href={`/post/${post.slug}`} className="group block">
              <p className="text-base leading-relaxed text-[color:var(--foreground)] group-hover:text-[color:var(--primary)]">
                {post.content}
              </p>
            </Link>

            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Avatar imageUrl={post.userPhotoUrl} label={post.userName} />
                <span className="text-sm text-[color:var(--muted)]">{post.userName}</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-[color:var(--muted)]">
                <span>{post.likesCount} likes</span>
                <span>{post.commentsCount} comments</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
