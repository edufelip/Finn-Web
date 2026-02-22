import { describe, expect, it } from 'vitest';
import {
  commitOptimisticLandingPost,
  createOptimisticLandingPost,
} from './optimistic-publish';

describe('optimistic-publish', () => {
  it('creates normalized optimistic posts', () => {
    const post = createOptimisticLandingPost({
      clientId: 'client-123',
      content: '  hello    world  ',
      communityId: 42,
      communityTitle: 'Leadership',
      userId: 'user-1',
      userName: 'maria',
      userPhotoUrl: null,
    });

    expect(post.clientId).toBe('client-123');
    expect(post.content).toBe('hello world');
    expect(post.communitySlug).toContain('42-');
    expect(post.optimisticStatus).toBe('pending');
    expect(post.id).toBeLessThan(0);
  });

  it('commits optimistic post with persisted identifiers', () => {
    const optimisticPost = createOptimisticLandingPost({
      clientId: 'client-999',
      content: 'My draft',
      communityId: 7,
      communityTitle: 'Design',
      userId: 'user-2',
      userName: 'sarah',
      userPhotoUrl: null,
    });

    const committedPost = commitOptimisticLandingPost({
      optimisticPost,
      persistedPost: {
        id: 910,
        slug: '910-my-draft',
        createdAt: '2026-02-22T00:00:00.000Z',
      },
    });

    expect(committedPost.id).toBe(910);
    expect(committedPost.slug).toBe('910-my-draft');
    expect(committedPost.createdAt).toBe('2026-02-22T00:00:00.000Z');
    expect(committedPost.optimisticStatus).toBe('committed');
  });
});
