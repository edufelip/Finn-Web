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
      <label className="block text-sm text-[color:var(--foreground)]">
        Email for magic link
        <input
          type="email"
          value={email}
          onChange={(event) => onEmailChange(event.target.value)}
          placeholder="you@example.com"
          className="mt-2 w-full rounded-xl border border-[color:var(--outline)] bg-white px-3 py-2 text-sm text-[color:var(--foreground)] outline-none focus:border-[color:var(--primary)]"
        />
      </label>
      <button
        type="button"
        onClick={onSendMagicLink}
        className="rounded-full bg-[color:var(--primary)] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-105"
      >
        Send magic link
      </button>
    </div>
  );
}
