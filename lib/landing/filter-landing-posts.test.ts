import { describe, expect, it } from 'vitest';
import { filterLandingPostsByQuery } from './filter-landing-posts';
import type { LandingPost } from './types';

const POSTS: LandingPost[] = [
  {
    id: 8,
    slug: '8-q1-notes',
    content: 'Quarterly planning update',
    imageUrl: null,
    createdAt: null,
    communityId: 44,
    communitySlug: '44-planning-circle',
    communityTitle: 'Planning Circle',
    communityTopicLabel: null,
    communityImageUrl: null,
    userId: 'u1',
    userName: 'Mia',
    userPhotoUrl: null,
    likesCount: 0,
    commentsCount: 0,
  },
];

describe('filterLandingPostsByQuery', () => {
  it('matches post by community topic label from post context', () => {
    const filtered = filterLandingPostsByQuery(
      [
        {
          ...POSTS[0],
          communityTopicLabel: 'Strategy',
        },
      ],
      'strategy'
    );
    expect(filtered.map((post) => post.id)).toEqual([8]);
  });

  it('returns empty when topic lookup is missing', () => {
    const filtered = filterLandingPostsByQuery(POSTS, 'strategy');
    expect(filtered).toEqual([]);
  });
});
