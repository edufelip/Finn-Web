import type { LandingCommunity } from './types';
import type { LandingPost } from './types';

export type CommunityTopicLabelLookup = Record<number, string>;

type CommunityTopicSource = Pick<LandingCommunity, 'id' | 'topicLabel'>;
type PostCommunityTopicSource = Pick<LandingPost, 'communityId' | 'communityTopicLabel'>;

function normalizeTopicLabel(topicLabel: string | null | undefined): string {
  return (topicLabel ?? '').trim();
}

export function buildCommunityTopicLabelLookup(
  communities: readonly CommunityTopicSource[]
): CommunityTopicLabelLookup {
  const lookup: CommunityTopicLabelLookup = {};

  for (const community of communities) {
    const normalizedTopicLabel = normalizeTopicLabel(community.topicLabel);
    if (!normalizedTopicLabel) {
      continue;
    }

    lookup[community.id] = normalizedTopicLabel;
  }

  return lookup;
}

export function resolveCommunityTopicLabel(
  lookup: CommunityTopicLabelLookup,
  communityId: number
): string | null {
  return lookup[communityId] ?? null;
}

export function mergeCommunityTopicLabelLookups(
  ...lookups: ReadonlyArray<CommunityTopicLabelLookup>
): CommunityTopicLabelLookup {
  return lookups.reduce<CommunityTopicLabelLookup>((current, lookup) => ({ ...current, ...lookup }), {});
}

export function collectMissingCommunityTopicIds(
  posts: readonly PostCommunityTopicSource[],
  lookup: CommunityTopicLabelLookup
): number[] {
  const missingIds = new Set<number>();

  for (const post of posts) {
    if (normalizeTopicLabel(post.communityTopicLabel)) {
      continue;
    }

    if (lookup[post.communityId]) {
      continue;
    }

    missingIds.add(post.communityId);
  }

  return Array.from(missingIds).sort((left, right) => left - right);
}

export function applyCommunityTopicLabelsToPosts<T extends PostCommunityTopicSource>(
  posts: readonly T[],
  lookup: CommunityTopicLabelLookup
): T[] {
  return posts.map((post) => {
    const currentTopicLabel = normalizeTopicLabel(post.communityTopicLabel);
    if (currentTopicLabel) {
      return post;
    }

    const resolvedTopicLabel = resolveCommunityTopicLabel(lookup, post.communityId);
    if (!resolvedTopicLabel) {
      return post;
    }

    return {
      ...post,
      communityTopicLabel: resolvedTopicLabel,
    };
  });
}
