'use client';

import { useState } from 'react';
import { useLandingAuth } from '../auth/LandingAuthProvider';
import SkeletonBlock from '../ui/SkeletonBlock';

export default function LandingAuthTrigger() {
  const { auth, openAuthModal } = useLandingAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    if (isSigningOut) {
      return;
    }

    setIsSigningOut(true);
    try {
      await auth.signOut();
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <>
      {auth.isLoadingAuth ? (
        <div role="status" aria-live="polite" className="inline-flex items-center">
          <SkeletonBlock className="h-9 w-20 rounded-full" />
          <span className="sr-only">Loading authentication status</span>
        </div>
      ) : auth.isAuthenticated ? (
        <div className="flex items-center gap-1.5">
          <span className="hidden rounded-full border border-[color:var(--outline)] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[color:var(--muted)] sm:inline-flex">
            {auth.displayName}
          </span>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="rounded-full border border-[color:var(--outline)] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[color:var(--foreground)] transition hover:border-[color:var(--primary)] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSigningOut ? 'Signing out...' : 'Sign out'}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={openAuthModal}
          className="rounded-full border border-[color:var(--outline)] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--foreground)] transition hover:border-[color:var(--primary)]"
        >
          Log in
        </button>
      )}
    </>
  );
}
