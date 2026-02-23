import SkeletonBlock from '../../ui/SkeletonBlock';
import ComposerPublishFormSkeleton from './ComposerPublishFormSkeleton';

export default function ComposerCardSkeleton() {
  return (
    <section
      className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.08)] sm:p-4 2xl:p-5"
      aria-busy="true"
      aria-label="Loading composer"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <SkeletonBlock className="h-10 w-10 rounded-full" />
          <div className="space-y-1.5">
            <SkeletonBlock className="h-3 w-32 rounded-full" />
            <SkeletonBlock className="h-2.5 w-40 rounded-full" />
          </div>
        </div>
        <SkeletonBlock className="h-8 w-20 rounded-full" />
      </div>

      <div className="mt-3 flex flex-wrap gap-2" aria-hidden="true">
        <SkeletonBlock className="h-6 w-24 rounded-full" />
        <SkeletonBlock className="h-6 w-20 rounded-full" />
        <SkeletonBlock className="h-6 w-24 rounded-full" />
      </div>

      <div className="mt-4">
        <ComposerPublishFormSkeleton />
      </div>
    </section>
  );
}
