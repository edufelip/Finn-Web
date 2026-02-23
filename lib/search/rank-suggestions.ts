import { normalizeSearchQuery } from '../landing/filter-landing-data';
import type { SearchSuggestion, SearchSuggestionCandidate } from './types';

const KIND_SCORE_BOOST: Record<SearchSuggestionCandidate['kind'], number> = {
  community: 30,
  topic: 20,
  author: 10,
};

function toTerms(query: string): string[] {
  return query
    .toLowerCase()
    .split(/\s+/)
    .map((term) => term.trim())
    .filter(Boolean);
}

function includesAllTerms(haystack: string, terms: string[]): boolean {
  return terms.every((term) => haystack.includes(term));
}

function scoreCandidate(candidate: SearchSuggestionCandidate, normalizedQuery: string, terms: string[]): number {
  const label = candidate.label.toLowerCase();
  let score = KIND_SCORE_BOOST[candidate.kind];

  if (label.startsWith(normalizedQuery)) {
    score += 120;
  } else if (label.includes(normalizedQuery)) {
    score += 70;
  }

  for (const term of terms) {
    if (label.includes(term)) {
      score += 25;
      continue;
    }
    score += 10;
  }

  return score;
}

export function rankSearchSuggestions(
  candidates: SearchSuggestionCandidate[],
  rawQuery: string,
  limit = 8
): SearchSuggestion[] {
  const normalizedQuery = normalizeSearchQuery(rawQuery).toLowerCase();
  if (!normalizedQuery) {
    return [];
  }

  const terms = toTerms(normalizedQuery);
  if (!terms.length) {
    return [];
  }

  const scored = candidates
    .filter((candidate) => includesAllTerms(candidate.searchText, terms))
    .map((candidate) => ({
      candidate,
      score: scoreCandidate(candidate, normalizedQuery, terms),
    }))
    .sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score;
      }
      return left.candidate.label.localeCompare(right.candidate.label);
    })
    .slice(0, Math.max(limit, 1));

  return scored.map(({ candidate }) => ({
    id: candidate.id,
    kind: candidate.kind,
    label: candidate.label,
    query: candidate.query,
    hint: candidate.hint,
  }));
}
