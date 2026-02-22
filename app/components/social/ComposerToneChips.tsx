export default function ComposerToneChips() {
  return (
    <div className="mt-3 flex flex-wrap gap-2 text-xs 2xl:mt-3.5">
      <span className="rounded-full border border-[color:var(--outline)] bg-[color:var(--background)] px-3 py-1 text-[11px] text-[color:var(--muted)]">
        High-signal only
      </span>
      <span className="rounded-full border border-[color:var(--outline)] bg-[color:var(--background)] px-3 py-1 text-[11px] text-[color:var(--muted)]">
        Be specific
      </span>
      <span className="rounded-full border border-[color:var(--outline)] bg-[color:var(--background)] px-3 py-1 text-[11px] text-[color:var(--muted)]">
        Cite context
      </span>
    </div>
  );
}
