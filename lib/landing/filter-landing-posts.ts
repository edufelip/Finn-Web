import { normalizeSearchQuery } from './filter-landing-data';
import type { LandingPost } from './types';

function searchablePostText(post: LandingPost): string {
  return `${post.content} ${post.communityTitle} ${post.communitySlug} ${post.userName}`.toLowerCase();
}

export function filterLandingPostsByQuery(posts: LandingPost[], rawQuery: string): LandingPost[] {
  const normalizedQuery = normalizeSearchQuery(rawQuery);
  if (!normalizedQuery) {
    return posts;
  }

  const terms = normalizedQuery.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) {
    return posts;
  }

  return posts.filter((post) => {
    const haystack = searchablePostText(post);
    return terms.every((term) => haystack.includes(term));
  });
}
