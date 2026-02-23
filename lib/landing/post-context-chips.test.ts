import { describe, expect, it } from 'vitest';
import { buildPostContextChips } from './post-context-chips';

describe('buildPostContextChips', () => {
  it('builds community and topic chips while preserving sort and feed state', () => {
    const chips = buildPostContextChips({
      communityId: 12,
      communityTitle: 'Leadership Circle',
      communityTopicLabel: 'Management',
      sortMode: 'top',
      feedScope: 'following',
    });

    expect(chips).toEqual([
      {
        id: 'community-12',
        kind: 'community',
        label: 'Leadership Circle',
        href: '/?q=Leadership+Circle&sort=top&feed=following',
      },
      {
        id: 'topic-12-management',
        kind: 'topic',
        label: 'Management',
        href: '/?q=Management&sort=top&feed=following',
      },
    ]);
  });

  it('omits topic chip when topic label is blank', () => {
    const chips = buildPostContextChips({
      communityId: 3,
      communityTitle: 'Design Guild',
      communityTopicLabel: '   ',
      sortMode: 'hot',
      feedScope: null,
    });

    expect(chips).toEqual([
      {
        id: 'community-3',
        kind: 'community',
        label: 'Design Guild',
        href: '/?q=Design+Guild',
      },
    ]);
  });
});
