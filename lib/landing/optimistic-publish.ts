import { buildSlugToken } from '../routing/slug-token';
import type { LandingFeedScope } from './feed-scope';
import type { LandingPost } from './types';

export type LandingOptimisticPost = LandingPost & {
  clientId: string;
  optimisticStatus: 'pending' | 'committed';
};

export type OptimisticPublishDraft = {
  content: string;
  communityId: number;
  communityTitle: string;
  userId: string;
  userName: string;
  userPhotoUrl: string | null;
  feedScope: LandingFeedScope;
};

export type OptimisticPersistedPost = {
  id: number | string | null | undefined;
  slug?: string | null;
  createdAt?: string | null;
};

type CreateOptimisticLandingPostInput = {
  clientId: string;
  content: string;
  communityId: number;
  communityTitle: string;
  userId: string;
  userName: string;
  userPhotoUrl: string | null;
};

type CommitOptimisticLandingPostInput = {
  optimisticPost: LandingOptimisticPost;
  persistedPost: OptimisticPersistedPost;
};

function toNumber(value: number | string | null | undefined): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === 'string') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return null;
}

function toNegativeId(seed: string): number {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash << 5) - hash + seed.charCodeAt(index);
    hash |= 0;
  }
  const absolute = Math.max(Math.abs(hash), 1);
  return -absolute;
}

export function createOptimisticPostClientId(): string {
  return `post-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createOptimisticLandingPost({
  clientId,
  content,
  communityId,
  communityTitle,
  userId,
  userName,
  userPhotoUrl,
}: CreateOptimisticLandingPostInput): LandingOptimisticPost {
  const normalizedContent = content.replace(/\s+/g, ' ').trim();
  const optimisticId = toNegativeId(clientId);
  const createdAt = new Date().toISOString();

  return {
    id: optimisticId,
    slug: `pending-${clientId}`,
    content: normalizedContent,
    imageUrl: null,
    createdAt,
    communityId,
    communitySlug: buildSlugToken(communityId, communityTitle),
    communityTitle,
    communityTopicLabel: null,
    communityImageUrl: null,
    userId,
    userName,
    userPhotoUrl,
    likesCount: 0,
    commentsCount: 0,
    clientId,
    optimisticStatus: 'pending',
  };
}

export function commitOptimisticLandingPost({
  optimisticPost,
  persistedPost,
}: CommitOptimisticLandingPostInput): LandingOptimisticPost {
  const persistedId = toNumber(persistedPost.id);
  const resolvedId = persistedId ?? optimisticPost.id;
  const resolvedSlug =
    (persistedPost.slug?.trim() ?? '') || buildSlugToken(resolvedId, optimisticPost.content);

  return {
    ...optimisticPost,
    id: resolvedId,
    slug: resolvedSlug,
    createdAt: persistedPost.createdAt ?? optimisticPost.createdAt,
    optimisticStatus: 'committed',
  };
}
