import type { LandingFeedPost } from './types';
import { isOptimisticPost } from './types';

type PostStatusBadgeProps = {
  post: LandingFeedPost;
};

type PostStatus = {
  label: string;
  className: string;
  isPending: boolean;
};

function resolvePostStatus(post: LandingFeedPost): PostStatus {
  const optimisticPost = isOptimisticPost(post) ? post : null;
  const isPending = optimisticPost?.optimisticStatus === 'pending';

  if (isPending) {
    return {
      label: 'Publishing...',
      className: 'border-[color:var(--primary)]/45 bg-[color:var(--primary)]/10 text-[color:var(--primary)]',
      isPending,
    };
  }

  if (optimisticPost?.optimisticStatus === 'committed') {
    return {
      label: 'Synced',
      className: 'border-emerald-500/45 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
      isPending,
    };
  }

  return {
    label: 'Public',
    className: 'border-[color:var(--outline)] text-[color:var(--muted)]',
    isPending,
  };
}

export default function PostStatusBadge({ post }: PostStatusBadgeProps) {
  const status = resolvePostStatus(post);

  return (
    <span
      className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${status.className}`}
      data-pending={status.isPending ? 'true' : 'false'}
    >
      {status.label}
    </span>
  );
}

export function isPendingPost(post: LandingFeedPost): boolean {
  return isOptimisticPost(post) && post.optimisticStatus === 'pending';
}
