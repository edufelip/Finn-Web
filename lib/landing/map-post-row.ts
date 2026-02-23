import { buildSlugToken } from '../routing/slug-token';
import type { LandingPost } from './types';

export type LandingPostRow = {
  id: number | string;
  slug?: string | null;
  content: string | null;
  image_url: string | null;
  created_at: string | null;
  community_id: number | string;
  community_slug?: string | null;
  community_title: string | null;
  community_topic_label?: string | null;
  community_image_url: string | null;
  user_id: string | null;
  user_name: string | null;
  user_photo_url: string | null;
  likes_count: number | string | null;
  comments_count: number | string | null;
};

function toNumber(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === 'string') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return 0;
}

function isHttpUrl(value: string | null | undefined): value is string {
  return typeof value === 'string' && /^https?:\/\//.test(value);
}

function toExcerpt(value: string | null, maxLength: number): string {
  const normalized = (value ?? '').replace(/\s+/g, ' ').trim();
  if (!normalized) {
    return 'No description yet.';
  }
  if (normalized.length <= maxLength) {
    return normalized;
  }
  return `${normalized.slice(0, maxLength - 1).trimEnd()}...`;
}

export function mapLandingPostRow(row: LandingPostRow): LandingPost {
  const id = toNumber(row.id);
  const communityId = toNumber(row.community_id);
  const communityTitle = row.community_title?.trim() || 'Community';

  return {
    id,
    slug: buildSlugToken(id, row.content?.trim() || `post-${id}`, row.slug),
    content: toExcerpt(row.content, 260),
    imageUrl: isHttpUrl(row.image_url) ? row.image_url : null,
    createdAt: row.created_at,
    communityId,
    communitySlug: buildSlugToken(communityId, communityTitle, row.community_slug),
    communityTitle,
    communityTopicLabel: row.community_topic_label?.trim() || null,
    communityImageUrl: isHttpUrl(row.community_image_url) ? row.community_image_url : null,
    userId: row.user_id ?? '',
    userName: row.user_name?.trim() || 'Community member',
    userPhotoUrl: isHttpUrl(row.user_photo_url) ? row.user_photo_url : null,
    likesCount: toNumber(row.likes_count),
    commentsCount: toNumber(row.comments_count),
  };
}
