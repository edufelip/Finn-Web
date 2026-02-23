import type { LandingCommunity, LandingData, LandingTopic } from './types';
import { buildLandingPostSearchText } from './post-search-text';

const MAX_QUERY_LENGTH = 120;

function normalizeText(value: string | null | undefined): string {
  return (value ?? '').toLowerCase();
}

function toSearchTerms(query: string): string[] {
  return query
    .toLowerCase()
    .split(/\s+/)
    .map((term) => term.trim())
    .filter(Boolean);
}

function includesAllTerms(haystack: string, terms: string[]): boolean {
  return terms.every((term) => haystack.includes(term));
}

function communitySearchText(community: LandingCommunity): string {
  const normalizedSlug = community.slug.replace(/^\d+-/, '');
  return [
    normalizeText(community.title),
    normalizeText(normalizedSlug),
    normalizeText(community.description),
    normalizeText(community.topicLabel),
  ].join(' ');
}

function topicSearchText(topic: LandingTopic): string {
  return normalizeText(topic.label);
}

export function normalizeSearchQuery(rawQuery: string | string[] | undefined): string {
  const value = Array.isArray(rawQuery) ? rawQuery[0] : rawQuery;
  if (!value) {
    return '';
  }
  return value.replace(/\s+/g, ' ').trim().slice(0, MAX_QUERY_LENGTH);
}

export function filterLandingDataByQuery(landingData: LandingData, searchQuery: string): LandingData {
  if (!searchQuery) {
    return landingData;
  }

  const terms = toSearchTerms(searchQuery);
  if (!terms.length) {
    return landingData;
  }

  return {
    ...landingData,
    communities: landingData.communities.filter((community) =>
      includesAllTerms(communitySearchText(community), terms)
    ),
    posts: landingData.posts.filter((post) => includesAllTerms(buildLandingPostSearchText(post), terms)),
    topics: landingData.topics.filter((topic) => includesAllTerms(topicSearchText(topic), terms)),
  };
}
