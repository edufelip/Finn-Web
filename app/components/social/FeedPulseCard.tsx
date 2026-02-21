type FeedPulseCardProps = {
  id?: string;
  postsCount: number;
  totalLikes: number;
  totalComments: number;
};

export default function FeedPulseCard({ id, postsCount, totalLikes, totalComments }: FeedPulseCardProps) {
  return (
    <section
      id={id}
      className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.08)] sm:p-4 2xl:p-5"
    >
      <h2 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[color:var(--muted)]">Feed Pulse</h2>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl border border-[color:var(--outline)] bg-[color:var(--background)] px-2 py-2 2xl:py-2.5">
          <p className="text-lg font-semibold text-[color:var(--foreground)]">{postsCount}</p>
          <p className="text-[11px] leading-[1.35] text-[color:var(--muted)] 2xl:leading-[1.45]">Posts</p>
        </div>
        <div className="rounded-xl border border-[color:var(--outline)] bg-[color:var(--background)] px-2 py-2 2xl:py-2.5">
          <p className="text-lg font-semibold text-[color:var(--foreground)]">{totalLikes}</p>
          <p className="text-[11px] leading-[1.35] text-[color:var(--muted)] 2xl:leading-[1.45]">Likes</p>
        </div>
        <div className="rounded-xl border border-[color:var(--outline)] bg-[color:var(--background)] px-2 py-2 2xl:py-2.5">
          <p className="text-lg font-semibold text-[color:var(--foreground)]">{totalComments}</p>
          <p className="text-[11px] leading-[1.35] text-[color:var(--muted)] 2xl:leading-[1.45]">Comments</p>
        </div>
      </div>
    </section>
  );
}
