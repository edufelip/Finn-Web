import SkeletonBlock from '../../ui/SkeletonBlock';

export default function ComposerAuthStateSkeleton() {
  return (
    <div className="space-y-3" aria-hidden="true">
      <SkeletonBlock className="h-3 w-40 rounded-full" />
      <SkeletonBlock className="h-9 w-44 rounded-full" />
    </div>
  );
}
