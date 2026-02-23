import SkeletonBlock from '../../ui/SkeletonBlock';

export default function CommunityRailSkeleton() {
  return (
    <aside className="space-y-3.5" aria-busy="true" aria-label="Loading navigation rail">
      <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.06)] sm:p-3 2xl:p-3.5">
        <SkeletonBlock className="mb-2 h-2.5 w-20 rounded-full" />
        <div className="space-y-1">
          {Array.from({ length: 4 }, (_, index) => (
            <SkeletonBlock key={index} className="h-8 w-full rounded-xl" />
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.06)] sm:p-4 2xl:p-5">
        <div className="mb-3 flex items-center justify-between">
          <SkeletonBlock className="h-2.5 w-24 rounded-full" />
          <SkeletonBlock className="h-4 w-6 rounded-full" />
        </div>
        <div className="space-y-2">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="flex items-center gap-2.5 rounded-xl px-2 py-1.5">
              <SkeletonBlock className="h-8 w-8 rounded-lg" />
              <div className="flex-1 space-y-1.5">
                <SkeletonBlock className="h-3 w-24 rounded-full" />
                <SkeletonBlock className="h-2.5 w-20 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.06)] sm:p-3 2xl:p-3.5">
        <SkeletonBlock className="h-2.5 w-44 rounded-full" />
      </section>
    </aside>
  );
}
