import Link from 'next/link';
import type { PostContextChip } from '../../../../lib/landing/post-context-chips';

type PostContextChipsProps = {
  chips: PostContextChip[];
};

function toChipLabel(chip: PostContextChip): string {
  if (chip.kind === 'topic') {
    return `#${chip.label}`;
  }

  return chip.label;
}

export default function PostContextChips({ chips }: PostContextChipsProps) {
  if (!chips.length) {
    return null;
  }

  return (
    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
      {chips.map((chip) => (
        <Link
          key={chip.id}
          href={chip.href}
          className="rounded-full border border-[color:var(--outline)] bg-[color:var(--background)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[color:var(--muted)] transition hover:border-[color:var(--primary)] hover:text-[color:var(--foreground)]"
        >
          {toChipLabel(chip)}
        </Link>
      ))}
    </div>
  );
}
