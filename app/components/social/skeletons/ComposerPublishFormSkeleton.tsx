import SkeletonBlock from '../../ui/SkeletonBlock';

export default function ComposerPublishFormSkeleton() {
  return (
    <div className="space-y-3" aria-hidden="true">
      <div className="space-y-2">
        <SkeletonBlock className="h-3 w-20 rounded-full" />
        <SkeletonBlock className="h-10 w-full rounded-xl" />
      </div>

      <div className="space-y-2">
        <SkeletonBlock className="h-3 w-24 rounded-full" />
        <SkeletonBlock className="h-24 w-full rounded-xl" />
      </div>

      <div className="space-y-2 rounded-xl border border-[color:var(--outline)] bg-[color:var(--background)]/55 p-3">
        <SkeletonBlock className="h-2.5 w-52 rounded-full" />
        <SkeletonBlock className="h-2.5 w-48 rounded-full" />
        <SkeletonBlock className="h-2.5 w-56 rounded-full" />
      </div>

      <SkeletonBlock className="h-9 w-40 rounded-full" />
    </div>
  );
}
