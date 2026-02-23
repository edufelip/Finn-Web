import SkeletonBlock from '../../ui/SkeletonBlock';

export default function FeedPostCardSkeleton() {
  return (
    <article
      className="overflow-hidden rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] shadow-[0_1px_2px_rgba(15,23,42,0.08)]"
      data-slot="feed-skeleton-card"
      aria-hidden="true"
    >
      <div className="p-3.5 sm:p-4 2xl:p-5">
        <div className="mb-2.5 flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1.5">
            <SkeletonBlock className="h-3.5 w-36 rounded-full" />
            <SkeletonBlock className="h-2.5 w-44 rounded-full" />
          </div>
          <SkeletonBlock className="h-6 w-16 rounded-full" />
        </div>

        <div className="space-y-2">
          <SkeletonBlock className="h-3 w-full rounded-full" />
          <SkeletonBlock className="h-3 w-[92%] rounded-full" />
          <SkeletonBlock className="h-3 w-[78%] rounded-full" />
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <SkeletonBlock className="h-5 w-24 rounded-full" />
          <SkeletonBlock className="h-5 w-20 rounded-full" />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[color:var(--outline)]/80 pt-2.5 2xl:pt-3.5">
          <div className="flex items-center gap-2">
            <SkeletonBlock className="h-7 w-7 rounded-full" />
            <SkeletonBlock className="h-3 w-20 rounded-full" />
          </div>
          <div className="flex items-center gap-1.5">
            <SkeletonBlock className="h-7 w-24 rounded-full" />
            <SkeletonBlock className="h-7 w-28 rounded-full" />
          </div>
        </div>
      </div>
    </article>
  );
}
