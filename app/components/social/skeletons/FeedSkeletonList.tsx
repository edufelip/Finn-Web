import SkeletonBlock from '../../ui/SkeletonBlock';
import FeedPostCardSkeleton from './FeedPostCardSkeleton';

type FeedSkeletonListProps = {
  count?: number;
  withSortTabs?: boolean;
};

export default function FeedSkeletonList({ count = 3, withSortTabs = true }: FeedSkeletonListProps) {
  return (
    <section className="space-y-3.5" aria-busy="true" aria-label="Loading feed posts">
      {withSortTabs ? (
        <div className="flex flex-wrap items-center gap-2 pb-0.5" aria-hidden="true">
          <SkeletonBlock className="h-8 w-16 rounded-full" />
          <SkeletonBlock className="h-8 w-16 rounded-full" />
          <SkeletonBlock className="h-8 w-16 rounded-full" />
        </div>
      ) : null}

      <div className="space-y-3.5">
        {Array.from({ length: count }, (_, index) => (
          <FeedPostCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
}
