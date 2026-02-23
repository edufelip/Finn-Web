import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import FeedPostCard from './FeedPostCard';
import type { LandingPost } from '../../../../lib/landing/types';

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }: { href: string; children: unknown }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock('next/image', () => ({
  default: ({ alt, ...props }: { alt: string }) => <span aria-label={alt} {...props} />,
}));

const BASE_POST: LandingPost = {
  id: 9,
  slug: '9-layout-system',
  content: 'Layout system lessons',
  imageUrl: null,
  createdAt: '2026-02-23T00:00:00.000Z',
  communityId: 42,
  communitySlug: '42-leadership-circle',
  communityTitle: 'Leadership Circle',
  communityTopicLabel: 'Management',
  communityImageUrl: null,
  userId: 'user-1',
  userName: 'Ava',
  userPhotoUrl: null,
  likesCount: 20,
  commentsCount: 5,
};

describe('FeedPostCard', () => {
  it('renders community and topic chip links preserving sort and feed', () => {
    const markup = renderToStaticMarkup(
      <FeedPostCard post={BASE_POST} sortMode="top" feedScope="following" />
    );

    expect(markup).toContain('href="/?q=Leadership+Circle&amp;sort=top&amp;feed=following"');
    expect(markup).toContain('href="/?q=Management&amp;sort=top&amp;feed=following"');
    expect(markup).toContain('#Management');
  });

  it('omits topic chip when post has no topic context', () => {
    const markup = renderToStaticMarkup(
      <FeedPostCard
        post={{
          ...BASE_POST,
          communityTopicLabel: null,
        }}
        sortMode="hot"
        feedScope={null}
      />
    );

    expect(markup).toContain('href="/?q=Leadership+Circle"');
    expect(markup).not.toContain('#Management');
  });
});
