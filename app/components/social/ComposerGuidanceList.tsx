import type { ComposerGuidance } from './composer-guidance';

type ComposerGuidanceListProps = {
  guidance: ComposerGuidance;
};

function ComposerGuidanceItem({ isComplete, label }: { isComplete: boolean; label: string }) {
  return (
    <li className="flex items-center gap-2">
      <span
        className={`inline-flex h-2.5 w-2.5 rounded-full ${
          isComplete ? 'bg-emerald-500' : 'bg-[color:var(--outline)]'
        }`}
        aria-hidden="true"
      />
      <span className={isComplete ? 'text-[color:var(--foreground)]' : 'text-[color:var(--muted)]'}>{label}</span>
    </li>
  );
}

export default function ComposerGuidanceList({ guidance }: ComposerGuidanceListProps) {
  const remainingCharactersLabel =
    guidance.remainingCharacters === 1
      ? '1 more character needed'
      : `${guidance.remainingCharacters} more characters needed`;

  return (
    <section
      aria-label="Composer publishing requirements"
      className="rounded-xl border border-[color:var(--outline)] bg-[color:var(--background)] px-3 py-2.5 text-[11px] leading-[1.4]"
    >
      <ul className="space-y-1.5">
        <ComposerGuidanceItem
          isComplete={guidance.hasMinimumCharacters}
          label={
            guidance.hasMinimumCharacters
              ? `Minimum ${guidance.minCharactersRequired} characters`
              : `Minimum ${guidance.minCharactersRequired} characters (${remainingCharactersLabel})`
          }
        />
        <ComposerGuidanceItem
          isComplete={guidance.hasSelectedCommunity}
          label="Community selected"
        />
        <ComposerGuidanceItem
          isComplete={guidance.matchesPostingPolicy}
          label="Posting policy: only communities you follow"
        />
      </ul>
    </section>
  );
}
