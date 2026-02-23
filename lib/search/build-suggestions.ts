import type { LandingData } from '../landing/types';
import type { SearchSuggestionCandidate } from './types';

function normalizeText(value: string | null | undefined): string {
  return (value ?? '').toLowerCase();
}

function normalizeSlug(value: string): string {
  return value.replace(/^\d+-/, '');
}

function toLabel(value: string | null | undefined, fallback: string): string {
  const normalized = (value ?? '').trim();
  return normalized || fallback;
}

function createCommunityCandidate(input: {
  id: number;
  title: string;
  slug: string;
  description: string;
  topicLabel: string | null;
}): SearchSuggestionCandidate {
  const searchText = [
    normalizeText(input.title),
    normalizeText(normalizeSlug(input.slug)),
    normalizeText(input.description),
    normalizeText(input.topicLabel),
  ].join(' ');

  return {
    id: `community-${input.id}`,
    kind: 'community',
    label: input.title,
    query: input.title,
    searchText,
    hint: 'Community',
  };
}

function createTopicCandidate(input: { id: number; label: string }): SearchSuggestionCandidate {
  return {
    id: `topic-${input.id}`,
    kind: 'topic',
    label: input.label,
    query: input.label,
    searchText: normalizeText(input.label),
    hint: 'Topic',
  };
}

function createAuthorCandidate(input: { label: string }): SearchSuggestionCandidate {
  const normalized = normalizeText(input.label);
  return {
    id: `author-${normalized}`,
    kind: 'author',
    label: input.label,
    query: input.label,
    searchText: normalized,
    hint: 'Author',
  };
}

export function buildLandingSearchCandidates(landingData: LandingData): SearchSuggestionCandidate[] {
  const communityCandidates = landingData.communities.map((community) =>
    createCommunityCandidate({
      id: community.id,
      title: toLabel(community.title, 'Community'),
      slug: community.slug,
      description: community.description,
      topicLabel: community.topicLabel,
    })
  );

  const topicCandidates = landingData.topics.map((topic) =>
    createTopicCandidate({
      id: topic.id,
      label: toLabel(topic.label, 'Topic'),
    })
  );

  const seenAuthors = new Set<string>();
  const authorCandidates: SearchSuggestionCandidate[] = [];
  for (const post of landingData.posts) {
    const authorLabel = toLabel(post.userName, 'Community member');
    const authorKey = normalizeText(authorLabel);
    if (!authorKey || seenAuthors.has(authorKey)) {
      continue;
    }
    seenAuthors.add(authorKey);
    authorCandidates.push(createAuthorCandidate({ label: authorLabel }));
  }

  return [...communityCandidates, ...topicCandidates, ...authorCandidates];
}
