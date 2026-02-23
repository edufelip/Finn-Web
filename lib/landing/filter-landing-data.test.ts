import { describe, expect, it } from 'vitest';
import { filterLandingDataByQuery } from './filter-landing-data';
import type { LandingData } from './types';

const LANDING_DATA: LandingData = {
  topics: [
    {
      id: 1,
      label: 'Design',
      icon: 'palette',
      communityCount: 1,
    },
  ],
  communities: [
    {
      id: 10,
      slug: '10-pixel-guild',
      title: 'Pixel Guild',
      description: 'Crafting better UI',
      imageUrl: null,
      subscribersCount: 100,
      postsCount: 20,
      topicLabel: 'Design',
      createdAt: null,
    },
    {
      id: 20,
      slug: '20-growth-loop',
      title: 'Growth Loop',
      description: 'Marketing chats',
      imageUrl: null,
      subscribersCount: 90,
      postsCount: 10,
      topicLabel: 'Marketing',
      createdAt: null,
    },
  ],
  posts: [
    {
      id: 101,
      slug: '101-layout-notes',
      content: 'Spacing system notes',
      imageUrl: null,
      createdAt: null,
      communityId: 10,
      communitySlug: '10-pixel-guild',
      communityTitle: 'Pixel Guild',
      communityTopicLabel: 'Design',
      communityImageUrl: null,
      userId: 'u1',
      userName: 'Ada',
      userPhotoUrl: null,
      likesCount: 3,
      commentsCount: 1,
    },
    {
      id: 202,
      slug: '202-funnel-notes',
      content: 'Growth campaign notes',
      imageUrl: null,
      createdAt: null,
      communityId: 20,
      communitySlug: '20-growth-loop',
      communityTitle: 'Growth Loop',
      communityTopicLabel: 'Marketing',
      communityImageUrl: null,
      userId: 'u2',
      userName: 'Leo',
      userPhotoUrl: null,
      likesCount: 1,
      commentsCount: 0,
    },
  ],
  status: 'live',
  diagnostics: [],
};

describe('filterLandingDataByQuery', () => {
  it('includes posts that match a community topic label', () => {
    const filtered = filterLandingDataByQuery(LANDING_DATA, 'design');
    expect(filtered.posts.map((post) => post.id)).toEqual([101]);
  });
});
