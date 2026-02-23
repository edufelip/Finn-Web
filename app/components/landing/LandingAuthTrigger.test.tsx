import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import LandingAuthTrigger from './LandingAuthTrigger';

vi.mock('../auth/LandingAuthProvider', () => ({
  useLandingAuth: () => ({
    auth: {
      isLoadingAuth: true,
      isAuthenticated: false,
      displayName: 'Guest',
      signOut: vi.fn(),
    },
    openAuthModal: vi.fn(),
  }),
}));

describe('LandingAuthTrigger', () => {
  it('renders skeleton auth trigger while auth state is loading', () => {
    const markup = renderToStaticMarkup(<LandingAuthTrigger />);
    expect(markup).toContain('finn-skeleton');
    expect(markup).not.toContain('Loading...');
  });
});
