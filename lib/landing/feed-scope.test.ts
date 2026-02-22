import { describe, expect, it } from 'vitest';
import {
  normalizeLandingFeedScope,
  resolveEffectiveLandingFeedScope,
  resolveLandingFeedScope,
} from './feed-scope';

describe('feed-scope', () => {
  it('normalizes known scopes and rejects invalid values', () => {
    expect(normalizeLandingFeedScope('FOLLOWING')).toBe('following');
    expect(normalizeLandingFeedScope('explore')).toBe('explore');
    expect(normalizeLandingFeedScope('invalid')).toBeNull();
  });

  it('resolves default scope by auth state', () => {
    expect(resolveLandingFeedScope({ rawFeedScope: undefined, isAuthenticated: true })).toBe('following');
    expect(resolveLandingFeedScope({ rawFeedScope: undefined, isAuthenticated: false })).toBe('explore');
  });

  it('coerces anonymous following to explore for effective scope', () => {
    expect(
      resolveEffectiveLandingFeedScope({
        initialFeedScope: 'following',
        isAuthenticated: false,
      })
    ).toBe('explore');
  });
});
