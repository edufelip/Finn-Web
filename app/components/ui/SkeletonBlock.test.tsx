import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import SkeletonBlock from './SkeletonBlock';

describe('SkeletonBlock', () => {
  it('renders inverse tone class when configured', () => {
    const markup = renderToStaticMarkup(<SkeletonBlock tone="inverse" className="h-4 w-8 rounded-full" />);
    expect(markup).toContain('finn-skeleton-inverse');
  });
});
