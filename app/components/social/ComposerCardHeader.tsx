'use client';

import { memo } from 'react';

type ComposerCardHeaderProps = {
  isAuthenticated: boolean;
  displayName: string;
  onSignOut: () => void | Promise<void>;
};

function ComposerCardHeader({ isAuthenticated, displayName, onSignOut }: ComposerCardHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--primary)]/15 text-sm font-semibold text-[color:var(--foreground)]">
          {isAuthenticated ? displayName.slice(0, 1).toUpperCase() : 'U'}
        </div>
        <div className="min-w-0">
          <h2 className="line-clamp-1 text-[15px] font-semibold leading-[1.25] text-[color:var(--foreground)] 2xl:leading-[1.32]">
            Start a discussion
          </h2>
          <p className="mt-0.5 text-xs leading-[1.35] text-[color:var(--muted)] 2xl:leading-[1.45]">
            {isAuthenticated ? `Signed in as ${displayName}.` : 'Sign in to start a discussion.'}
          </p>
        </div>
      </div>
      {isAuthenticated ? (
        <button
          type="button"
          onClick={onSignOut}
          className="rounded-full border border-[color:var(--outline)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--foreground)] transition hover:border-[color:var(--primary)]"
        >
          Sign out
        </button>
      ) : null}
    </div>
  );
}

export default memo(ComposerCardHeader);
