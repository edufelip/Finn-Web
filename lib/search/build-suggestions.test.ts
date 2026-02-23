import { describe, expect, it } from 'vitest';
import { buildLandingSearchCandidates } from './build-suggestions';

describe('buildLandingSearchCandidates', () => {
  it('builds community/topic/author candidates with normalized search text and deduped authors', () => {
    const candidates = buildLandingSearchCandidates({
      topics: [
        {
          id: 9,
          label: 'Leadership',
          icon: 'group',
          communityCount: 2,
        },
      ],
      communities: [
        {
          id: 1,
          slug: '12-leadership-circle',
          title: 'Leadership Circle',
          description: 'Remote management patterns',
          imageUrl: null,
          subscribersCount: 120,
          postsCount: 30,
          topicLabel: 'Leadership',
          createdAt: null,
        },
      ],
      posts: [
        {
          id: 101,
          slug: 'post-1',
          content: 'A',
          imageUrl: null,
          createdAt: null,
          communityId: 1,
          communitySlug: '12-leadership-circle',
          communityTitle: 'Leadership Circle',
          communityTopicLabel: 'Leadership',
          communityImageUrl: null,
          userId: 'u1',
          userName: 'Lea Thompson',
          userPhotoUrl: null,
          likesCount: 0,
          commentsCount: 0,
        },
        {
          id: 102,
          slug: 'post-2',
          content: 'B',
          imageUrl: null,
          createdAt: null,
          communityId: 1,
          communitySlug: '12-leadership-circle',
          communityTitle: 'Leadership Circle',
          communityTopicLabel: 'Leadership',
          communityImageUrl: null,
          userId: 'u2',
          userName: 'lea thompson',
          userPhotoUrl: null,
          likesCount: 0,
          commentsCount: 0,
        },
      ],
      status: 'live',
      diagnostics: [],
    });

    const communityCandidate = candidates.find((candidate) => candidate.kind === 'community');
    expect(communityCandidate).toBeTruthy();
    expect(communityCandidate?.searchText).toContain('leadership circle');
    expect(communityCandidate?.searchText).toContain('leadership-circle');
    expect(communityCandidate?.searchText).toContain('remote management patterns');
    expect(communityCandidate?.searchText).toContain('leadership');

    const authorCandidates = candidates.filter((candidate) => candidate.kind === 'author');
    expect(authorCandidates).toHaveLength(1);
    expect(authorCandidates[0]?.label).toBe('Lea Thompson');

    expect(candidates.map((candidate) => candidate.kind)).toEqual(['community', 'topic', 'author']);
  });
});
