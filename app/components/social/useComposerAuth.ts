'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Session, SupabaseClient } from '@supabase/supabase-js';
import { createSupabaseBrowserClient } from '../../../lib/supabase/browser-client';
import type { AuthActionResult, SocialAuthProvider } from '../auth/types';

export type UseComposerAuthResult = {
  client: SupabaseClient | null;
  session: Session | null;
  isLoadingAuth: boolean;
  isAuthenticated: boolean;
  displayName: string;
  sendEmailOtp: (email: string) => Promise<AuthActionResult>;
  verifyEmailOtp: (email: string, token: string) => Promise<AuthActionResult>;
  signInWithOAuthProvider: (provider: SocialAuthProvider) => Promise<AuthActionResult>;
  signOut: () => Promise<void>;
};

function displayNameFromSession(session: Session | null): string {
  const email = session?.user?.email?.trim();
  if (!email) {
    return 'member';
  }
  return email.split('@')[0] || 'member';
}

async function resolveSession(client: SupabaseClient): Promise<Session | null> {
  const { data, error } = await client.auth.getSession();
  if (error) {
    return null;
  }
  return data.session ?? null;
}

export function useComposerAuth(): UseComposerAuthResult {
  const client = useMemo(() => createSupabaseBrowserClient(), []);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(Boolean(client));

  useEffect(() => {
    let mounted = true;
    if (!client) {
      return;
    }

    resolveSession(client).then((resolvedSession) => {
      if (!mounted) {
        return;
      }
      setSession(resolvedSession);
      setIsLoadingAuth(false);
    });

    const { data: listener } = client.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) {
        return;
      }
      setSession(nextSession);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [client]);

  const sendEmailOtp = useCallback(
    async (email: string): Promise<AuthActionResult> => {
      if (!client) {
        return { ok: false, message: 'Authentication is unavailable in this environment.' };
      }

      const normalizedEmail = email.trim();
      if (!normalizedEmail) {
        return { ok: false, message: 'Enter an email to receive a 6-digit code.' };
      }

      const { error } = await client.auth.signInWithOtp({
        email: normalizedEmail,
        options: {
          shouldCreateUser: true,
          emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
        },
      });

      if (error) {
        return { ok: false, message: error.message };
      }

      return { ok: true, message: 'We sent a 6-digit code to your email.' };
    },
    [client]
  );

  const verifyEmailOtp = useCallback(
    async (email: string, token: string): Promise<AuthActionResult> => {
      if (!client) {
        return { ok: false, message: 'Authentication is unavailable in this environment.' };
      }

      const normalizedEmail = email.trim();
      if (!normalizedEmail) {
        return { ok: false, message: 'Enter your email address first.' };
      }

      const normalizedToken = token.replace(/\s+/g, '');
      if (!/^\d{6}$/.test(normalizedToken)) {
        return { ok: false, message: 'Enter the 6-digit code from your email.' };
      }

      const { error } = await client.auth.verifyOtp({
        email: normalizedEmail,
        token: normalizedToken,
        type: 'email',
      });

      if (error) {
        return { ok: false, message: error.message };
      }

      return { ok: true, message: 'You are signed in.' };
    },
    [client]
  );

  const signInWithOAuthProvider = useCallback(
    async (provider: SocialAuthProvider): Promise<AuthActionResult> => {
      if (!client) {
        return { ok: false, message: 'Authentication is unavailable in this environment.' };
      }

      const redirectTo =
        typeof window !== 'undefined'
          ? (() => {
              const url = new URL(window.location.href);
              url.hash = '';
              return url.toString();
            })()
          : undefined;

      const { error } = await client.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo,
          ...(provider === 'google'
            ? {
                queryParams: {
                  prompt: 'select_account',
                },
              }
            : {}),
        },
      });

      if (error) {
        return { ok: false, message: error.message };
      }

      return { ok: true, message: `Redirecting to ${provider === 'google' ? 'Google' : 'Apple'}...` };
    },
    [client]
  );

  const signOut = useCallback(async (): Promise<void> => {
    if (!client) {
      return;
    }
    await client.auth.signOut();
  }, [client]);

  return useMemo(
    () => ({
      client,
      session,
      isLoadingAuth,
      isAuthenticated: Boolean(session?.user?.id),
      displayName: displayNameFromSession(session),
      sendEmailOtp,
      verifyEmailOtp,
      signInWithOAuthProvider,
      signOut,
    }),
    [client, isLoadingAuth, sendEmailOtp, session, signInWithOAuthProvider, signOut, verifyEmailOtp]
  );
}
