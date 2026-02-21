'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Session, SupabaseClient } from '@supabase/supabase-js';
import { createSupabaseBrowserClient } from '../../../lib/supabase/browser-client';

type MagicLinkResult = {
  ok: boolean;
  message: string;
};

type UseComposerAuthResult = {
  client: SupabaseClient | null;
  session: Session | null;
  isLoadingAuth: boolean;
  isAuthenticated: boolean;
  displayName: string;
  sendMagicLink: (email: string) => Promise<MagicLinkResult>;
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

  const sendMagicLink = async (email: string): Promise<MagicLinkResult> => {
    if (!client) {
      return { ok: false, message: 'Authentication is unavailable in this environment.' };
    }

    const normalizedEmail = email.trim();
    if (!normalizedEmail) {
      return { ok: false, message: 'Enter an email to receive a sign-in link.' };
    }

    const { error } = await client.auth.signInWithOtp({
      email: normalizedEmail,
      options: {
        emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
      },
    });

    if (error) {
      return { ok: false, message: error.message };
    }

    return { ok: true, message: 'Check your email and open the magic link to authenticate.' };
  };

  const signOut = async (): Promise<void> => {
    if (!client) {
      return;
    }
    await client.auth.signOut();
  };

  return {
    client,
    session,
    isLoadingAuth,
    isAuthenticated: Boolean(session?.user?.id),
    displayName: displayNameFromSession(session),
    sendMagicLink,
    signOut,
  };
}
