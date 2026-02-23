import type { LandingPost } from './types';

function normalizeText(value: string | null | undefined): string {
  return (value ?? '').toLowerCase();
}

export function buildLandingPostSearchText(post: LandingPost): string {
  return [
    normalizeText(post.content),
    normalizeText(post.communityTitle),
    normalizeText(post.communitySlug.replace(/^\d+-/, '')),
    normalizeText(post.communityTopicLabel),
    normalizeText(post.userName),
  ].join(' ');
}
