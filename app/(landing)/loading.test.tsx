import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Loading from './loading';

describe('app loading shell', () => {
  it('renders composer, feed, and rail skeleton regions', () => {
    const markup = renderToStaticMarkup(<Loading />);
    expect(markup).toContain('aria-label="Loading composer"');
    expect(markup).toContain('aria-label="Loading feed posts"');
    expect(markup).toContain('aria-label="Loading navigation rail"');
    expect(markup).toContain('aria-label="Loading insights rail"');
  });
});
