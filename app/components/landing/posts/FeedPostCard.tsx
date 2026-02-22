import Image from 'next/image';
import Link from 'next/link';
import { memo } from 'react';
import PostActionChip from './PostActionChip';
import PostAvatar from './PostAvatar';
import { formatCount, formatDate } from './post-format';
import PostStatusBadge, { isPendingPost } from './PostStatusBadge';
import type { LandingFeedPost } from './types';

type FeedPostCardProps = {
  post: LandingFeedPost;
};

function FeedPostCardComponent({ post }: FeedPostCardProps) {
  const isPending = isPendingPost(post);
  const postHref = `/post/${post.slug}`;

  return (
    <article className="overflow-hidden rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] shadow-[0_1px_2px_rgba(15,23,42,0.08)] transition hover:shadow-[0_8px_18px_rgba(15,23,42,0.12)]">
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
          <PostStatusBadge post={post} />
        </div>

        {isPending ? (
          <p className="text-[15px] leading-[1.52] text-[color:var(--foreground)] 2xl:leading-[1.65]">
            {post.content}
          </p>
        ) : (
          <Link href={postHref} className="group block">
            <p className="text-[15px] leading-[1.52] text-[color:var(--foreground)] transition group-hover:text-[color:var(--primary)] 2xl:leading-[1.65]">
              {post.content}
            </p>
          </Link>
        )}

        {post.imageUrl ? (
          isPending ? (
            <div className="mt-3 rounded-xl border border-[color:var(--outline)] bg-[color:var(--background)] p-1 opacity-75 2xl:mt-4">
              <div className="relative h-48 overflow-hidden rounded-lg">
                <Image
                  src={post.imageUrl}
                  alt="Post media preview"
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          ) : (
            <Link href={postHref} className="mt-3 block 2xl:mt-4">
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
          )
        ) : null}

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[color:var(--outline)]/80 pt-2.5 2xl:pt-3.5">
          <div className="flex items-center gap-2">
            <PostAvatar imageUrl={post.userPhotoUrl} label={post.userName} />
            <span className="text-[13px] text-[color:var(--muted)]">{post.userName}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <PostActionChip href={postHref} disabled={isPending} label={`Vote ${formatCount(post.likesCount)}`} />
            <PostActionChip
              href={postHref}
              disabled={isPending}
              label={`Replies ${formatCount(post.commentsCount)}`}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

const FeedPostCard = memo(FeedPostCardComponent);

export default FeedPostCard;
