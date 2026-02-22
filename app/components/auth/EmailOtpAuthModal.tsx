'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { useAppleSafari } from './useAppleDevice';
import type { AuthActionResult, SocialAuthProvider } from './types';

type EmailOtpAuthModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSendOtp: (email: string) => Promise<AuthActionResult>;
  onVerifyOtp: (email: string, token: string) => Promise<AuthActionResult>;
  onSignInWithOAuthProvider: (provider: SocialAuthProvider) => Promise<AuthActionResult>;
};

type ModalStep = 'email' | 'verify';

type ModalStatus = {
  state: 'idle' | 'pending' | 'success' | 'error';
  message: string;
};

const RESEND_COOLDOWN_SECONDS = 30;

export default function EmailOtpAuthModal({
  isOpen,
  onClose,
  onSendOtp,
  onVerifyOtp,
  onSignInWithOAuthProvider,
}: EmailOtpAuthModalProps) {
  const [step, setStep] = useState<ModalStep>('email');
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [status, setStatus] = useState<ModalStatus>({ state: 'idle', message: '' });
  const [cooldownSeconds, setCooldownSeconds] = useState(0);
  const [oauthProviderPending, setOauthProviderPending] = useState<SocialAuthProvider | null>(null);
  const isAppleSafari = useAppleSafari();

  const resetModalState = useCallback(() => {
    setStep('email');
    setEmail('');
    setToken('');
    setStatus({ state: 'idle', message: '' });
    setCooldownSeconds(0);
    setOauthProviderPending(null);
  }, []);

  const handleClose = useCallback(() => {
    resetModalState();
    onClose();
  }, [onClose, resetModalState]);

  useEffect(() => {
    if (!isOpen || cooldownSeconds <= 0) {
      return;
    }

    const interval = window.setInterval(() => {
      setCooldownSeconds((value) => (value > 0 ? value - 1 : 0));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [cooldownSeconds, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [handleClose, isOpen]);

  const isPending = status.state === 'pending';

  const handleOAuthSignIn = async (provider: SocialAuthProvider) => {
    setOauthProviderPending(provider);
    setStatus({
      state: 'pending',
      message: `Redirecting to ${provider === 'google' ? 'Google' : 'Apple'}...`,
    });
    const result = await onSignInWithOAuthProvider(provider);
    setOauthProviderPending(null);

    if (result.ok) {
      setStatus({ state: 'success', message: result.message });
      return;
    }

    if (!result.ok) {
      setStatus({ state: 'error', message: result.message });
    }
  };

  const handleSendOtp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus({ state: 'pending', message: 'Sending code...' });
    const result = await onSendOtp(email);
    setStatus({ state: result.ok ? 'success' : 'error', message: result.message });

    if (!result.ok) {
      return;
    }

    setStep('verify');
    setToken('');
    setCooldownSeconds(RESEND_COOLDOWN_SECONDS);
  };

  const handleVerifyOtp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus({ state: 'pending', message: 'Verifying code...' });
    const result = await onVerifyOtp(email, token);
    setStatus({ state: result.ok ? 'success' : 'error', message: result.message });
    if (result.ok) {
      handleClose();
    }
  };

  const handleResend = async () => {
    if (cooldownSeconds > 0 || isPending) {
      return;
    }

    setStatus({ state: 'pending', message: 'Sending new code...' });
    const result = await onSendOtp(email);
    setStatus({ state: result.ok ? 'success' : 'error', message: result.message });
    if (result.ok) {
      setToken('');
      setCooldownSeconds(RESEND_COOLDOWN_SECONDS);
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close sign in modal"
        onClick={handleClose}
        className="absolute inset-0 bg-slate-950/55 backdrop-blur-[2px]"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="relative w-full max-w-md rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-5 shadow-[0_24px_60px_rgba(2,6,23,0.45)]"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 id="auth-modal-title" className="text-base font-semibold text-[color:var(--foreground)]">
              {step === 'email' ? 'Sign in to Finn' : 'Enter verification code'}
            </h2>
            <p className="mt-1 text-sm text-[color:var(--muted)]">
              {step === 'email'
                ? 'Use your email to receive a 6-digit code.'
                : `We sent a code to ${email || 'your email'}.`}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-full border border-[color:var(--outline)] px-2.5 py-1 text-xs font-semibold text-[color:var(--muted)] transition hover:border-[color:var(--primary)] hover:text-[color:var(--foreground)]"
          >
            Close
          </button>
        </div>

        {step === 'email' ? (
          <form onSubmit={handleSendOtp} className="space-y-3">
            <button
              type="button"
              onClick={() => void handleOAuthSignIn('google')}
              disabled={isPending || Boolean(oauthProviderPending)}
              className="flex h-11 w-full items-center justify-center rounded-xl border border-[color:var(--outline)] bg-[color:var(--background)] px-3 text-sm font-medium text-[color:var(--foreground)] transition hover:border-[color:var(--primary)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {oauthProviderPending === 'google' ? 'Connecting Google...' : 'Continue with Google'}
            </button>

            {isAppleSafari ? (
              <button
                type="button"
                onClick={() => void handleOAuthSignIn('apple')}
                disabled={isPending || Boolean(oauthProviderPending)}
                className="flex h-11 w-full items-center justify-center rounded-xl border border-[color:var(--outline)] bg-[color:var(--background)] px-3 text-sm font-medium text-[color:var(--foreground)] transition hover:border-[color:var(--primary)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {oauthProviderPending === 'apple' ? 'Connecting Apple...' : 'Continue with Apple'}
              </button>
            ) : null}

            <div className="flex items-center gap-2 py-0.5">
              <div className="h-px flex-1 bg-[color:var(--outline)]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[color:var(--muted)]">
                Or with email code
              </span>
              <div className="h-px flex-1 bg-[color:var(--outline)]" />
            </div>

            <label className="block text-sm font-medium text-[color:var(--foreground)]">
              Email
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="mt-2 h-11 w-full rounded-xl border border-[color:var(--outline)] bg-[color:var(--background)] px-3 text-sm text-[color:var(--foreground)] outline-none transition focus:border-[color:var(--primary)]"
              />
            </label>

            <button
              type="submit"
              disabled={isPending || Boolean(oauthProviderPending)}
              className="w-full rounded-full bg-[color:var(--primary)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isPending ? 'Sending...' : 'Send code'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-3">
            <label className="block text-sm font-medium text-[color:var(--foreground)]">
              6-digit code
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                maxLength={6}
                required
                value={token}
                onChange={(event) => setToken(event.target.value.replace(/\D+/g, '').slice(0, 6))}
                placeholder="123456"
                className="mt-2 h-11 w-full rounded-xl border border-[color:var(--outline)] bg-[color:var(--background)] px-3 text-sm tracking-[0.22em] text-[color:var(--foreground)] outline-none transition focus:border-[color:var(--primary)]"
              />
            </label>

            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-full bg-[color:var(--primary)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isPending ? 'Verifying...' : 'Verify and sign in'}
            </button>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setStep('email');
                  setToken('');
                  setStatus({ state: 'idle', message: '' });
                }}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--muted)] transition hover:text-[color:var(--foreground)]"
              >
                Change email
              </button>

              <button
                type="button"
                onClick={handleResend}
                disabled={isPending || cooldownSeconds > 0}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--primary)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {cooldownSeconds > 0 ? `Resend in ${cooldownSeconds}s` : 'Resend code'}
              </button>
            </div>
          </form>
        )}

        {status.message ? (
          <p className={`mt-4 text-sm ${status.state === 'error' ? 'text-rose-600' : 'text-[color:var(--muted)]'}`}>
            {status.message}
          </p>
        ) : null}
      </div>
    </div>
  );
}
