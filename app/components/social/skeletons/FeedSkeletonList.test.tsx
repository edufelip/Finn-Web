import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import FeedSkeletonList from './FeedSkeletonList';

describe('FeedSkeletonList', () => {
  it('renders configured amount of feed skeleton cards', () => {
    const markup = renderToStaticMarkup(<FeedSkeletonList count={2} withSortTabs={false} />);
    const cardMatches = markup.match(/data-slot="feed-skeleton-card"/g) ?? [];
    expect(cardMatches).toHaveLength(2);
  });
});
