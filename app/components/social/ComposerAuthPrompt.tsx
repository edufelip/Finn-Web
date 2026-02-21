'use client';

type ComposerAuthPromptProps = {
  email: string;
  onEmailChange: (value: string) => void;
  onSendMagicLink: () => void;
};

export default function ComposerAuthPrompt({
  email,
  onEmailChange,
  onSendMagicLink,
}: ComposerAuthPromptProps) {
  return (
    <div className="space-y-3">
      <p className="text-[13px] text-[color:var(--muted)]">Use a magic link to publish from web.</p>
      <label className="block text-[13px] font-medium text-[color:var(--foreground)]">
        Email
        <input
          type="email"
          value={email}
          onChange={(event) => onEmailChange(event.target.value)}
          placeholder="you@example.com"
          className="mt-2 w-full rounded-xl border border-[color:var(--outline)] bg-[color:var(--surface)] px-3 py-2 text-[13px] text-[color:var(--foreground)] outline-none transition placeholder:text-[color:var(--muted)]/80 focus:border-[color:var(--primary)]"
        />
      </label>
      <button
        type="button"
        onClick={onSendMagicLink}
        className="rounded-full bg-[color:var(--primary)] px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition hover:brightness-110"
      >
        Send magic link
      </button>
    </div>
  );
}
