'use client';

import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import EmailOtpAuthModal from './EmailOtpAuthModal';
import type { UseComposerAuthResult } from '../social/useComposerAuth';
import { useComposerAuth } from '../social/useComposerAuth';

type LandingAuthContextValue = {
  auth: UseComposerAuthResult;
  openAuthModal: () => void;
  closeAuthModal: () => void;
};

const LandingAuthContext = createContext<LandingAuthContextValue | null>(null);

type LandingAuthProviderProps = {
  children: ReactNode;
};

export default function LandingAuthProvider({ children }: LandingAuthProviderProps) {
  const auth = useComposerAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const openAuthModal = useCallback(() => {
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
  }, []);

  const contextValue = useMemo(
    () => ({
      auth,
      openAuthModal,
      closeAuthModal,
    }),
    [auth, closeAuthModal, openAuthModal]
  );

  return (
    <LandingAuthContext.Provider value={contextValue}>
      {children}
      <EmailOtpAuthModal
        isOpen={isAuthModalOpen}
        onClose={closeAuthModal}
        onSendOtp={auth.sendEmailOtp}
        onVerifyOtp={auth.verifyEmailOtp}
        onSignInWithOAuthProvider={auth.signInWithOAuthProvider}
      />
    </LandingAuthContext.Provider>
  );
}

export function useLandingAuth(): LandingAuthContextValue {
  const value = useContext(LandingAuthContext);
  if (!value) {
    throw new Error('useLandingAuth must be used within LandingAuthProvider.');
  }
  return value;
}
