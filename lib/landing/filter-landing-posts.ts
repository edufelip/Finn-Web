import { normalizeSearchQuery } from './filter-landing-data';
import { buildLandingPostSearchText } from './post-search-text';
import type { LandingPost } from './types';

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
    const haystack = buildLandingPostSearchText(post);
    return terms.every((term) => haystack.includes(term));
  });
}
