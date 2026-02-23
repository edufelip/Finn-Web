import SkeletonBlock from '../../ui/SkeletonBlock';

export default function FeedInsightsRailSkeleton() {
  return (
    <aside className="space-y-3.5" aria-busy="true" aria-label="Loading insights rail">
      <section className="relative overflow-hidden rounded-2xl border border-[color:var(--outline)] bg-[color:var(--primary)] p-3.5 shadow-[0_10px_24px_rgba(15,23,42,0.2)] sm:p-4 2xl:p-5">
        <div className="space-y-2">
          <SkeletonBlock tone="inverse" className="h-2.5 w-16 rounded-full" />
          <SkeletonBlock tone="inverse" className="h-5 w-52 rounded-full" />
          <SkeletonBlock tone="inverse" className="h-3 w-48 rounded-full" />
        </div>
        <div className="mt-3.5 flex flex-wrap gap-2">
          <SkeletonBlock tone="inverse" className="h-10 w-28 rounded-lg" />
          <SkeletonBlock tone="inverse" className="h-10 w-32 rounded-lg" />
        </div>
      </section>

      <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.08)] sm:p-4 2xl:p-5">
        <div className="mb-3 flex items-center justify-between">
          <SkeletonBlock className="h-3 w-36 rounded-full" />
          <SkeletonBlock className="h-3 w-10 rounded-full" />
        </div>
        <div className="space-y-3">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <SkeletonBlock className="h-8 w-8 rounded-lg" />
                <div className="space-y-1.5">
                  <SkeletonBlock className="h-3 w-24 rounded-full" />
                  <SkeletonBlock className="h-2.5 w-20 rounded-full" />
                </div>
              </div>
              <SkeletonBlock className="h-6 w-14 rounded-full" />
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.08)] sm:p-4 2xl:p-5">
        <div className="mb-4 flex items-center justify-between">
          <SkeletonBlock className="h-3 w-28 rounded-full" />
          <SkeletonBlock className="h-2.5 w-20 rounded-full" />
        </div>
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 6 }, (_, index) => (
            <SkeletonBlock key={index} className="h-6 w-20 rounded-full" />
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.08)] sm:p-4 2xl:p-5">
        <SkeletonBlock className="h-2.5 w-20 rounded-full" />
        <div className="mt-3 grid grid-cols-3 gap-2">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="rounded-xl border border-[color:var(--outline)] bg-[color:var(--background)] p-2">
              <SkeletonBlock className="mx-auto h-6 w-8 rounded-full" />
              <SkeletonBlock className="mx-auto mt-2 h-2.5 w-12 rounded-full" />
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}
