import { describe, expect, it } from 'vitest';
import {
  applyCommunityTopicLabelsToPosts,
  buildCommunityTopicLabelLookup,
  collectMissingCommunityTopicIds,
  mergeCommunityTopicLabelLookups,
} from './community-topic-lookup';
import type { LandingPost } from './types';

const POSTS: LandingPost[] = [
  {
    id: 1,
    slug: '1-a',
    content: 'A',
    imageUrl: null,
    createdAt: null,
    communityId: 10,
    communitySlug: '10-alpha',
    communityTitle: 'Alpha',
    communityTopicLabel: null,
    communityImageUrl: null,
    userId: 'u1',
    userName: 'Ana',
    userPhotoUrl: null,
    likesCount: 0,
    commentsCount: 0,
  },
  {
    id: 2,
    slug: '2-b',
    content: 'B',
    imageUrl: null,
    createdAt: null,
    communityId: 20,
    communitySlug: '20-beta',
    communityTitle: 'Beta',
    communityTopicLabel: 'Design',
    communityImageUrl: null,
    userId: 'u2',
    userName: 'Ben',
    userPhotoUrl: null,
    likesCount: 0,
    commentsCount: 0,
  },
];

describe('community-topic-lookup helpers', () => {
  it('collects only unresolved community ids', () => {
    const missingIds = collectMissingCommunityTopicIds(POSTS, { 20: 'Design' });
    expect(missingIds).toEqual([10]);
  });

  it('applies lookup labels only when post label is missing', () => {
    const enriched = applyCommunityTopicLabelsToPosts(POSTS, { 10: 'Leadership', 20: 'ShouldNotOverride' });
    expect(enriched[0]?.communityTopicLabel).toBe('Leadership');
    expect(enriched[1]?.communityTopicLabel).toBe('Design');
  });

  it('builds and merges lookups deterministically', () => {
    const fromCommunities = buildCommunityTopicLabelLookup([
      { id: 10, topicLabel: 'Leadership' },
      { id: 30, topicLabel: 'Growth' },
      { id: 40, topicLabel: null },
    ]);
    const merged = mergeCommunityTopicLabelLookups(fromCommunities, { 30: 'Marketing' });

    expect(fromCommunities).toEqual({ 10: 'Leadership', 30: 'Growth' });
    expect(merged).toEqual({ 10: 'Leadership', 30: 'Marketing' });
  });
});
