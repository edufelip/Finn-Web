import SkeletonBlock from '../ui/SkeletonBlock';

export default function LandingHeroSkeleton() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--outline)] bg-[color:var(--surface)] shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
      <div className="mx-auto w-full max-w-[100rem] px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <SkeletonBlock className="h-9 w-9 rounded-lg" />
            <div className="space-y-1.5">
              <SkeletonBlock className="h-3 w-24 rounded-full" />
              <SkeletonBlock className="h-2.5 w-16 rounded-full" />
            </div>
          </div>

          <div className="hidden w-full max-w-lg items-center gap-2 md:flex">
            <SkeletonBlock className="h-10 flex-1 rounded-full" />
            <SkeletonBlock className="h-9 w-16 rounded-full" />
          </div>

          <div className="flex items-center gap-1.5">
            <SkeletonBlock className="hidden h-9 w-14 rounded-full sm:block" />
            <SkeletonBlock className="h-9 w-20 rounded-full" />
            <SkeletonBlock className="h-9 w-9 rounded-full" />
            <SkeletonBlock className="h-9 w-20 rounded-full" />
          </div>
        </div>
      </div>

      <div className="border-t border-[color:var(--outline)]/70 px-4 py-2 md:hidden sm:px-6">
        <div className="mx-auto flex w-full max-w-[100rem] items-center gap-2">
          <SkeletonBlock className="h-10 flex-1 rounded-full" />
          <SkeletonBlock className="h-9 w-16 rounded-full" />
        </div>
      </div>
    </header>
  );
}
