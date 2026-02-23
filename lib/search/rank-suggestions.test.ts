import { describe, expect, it } from 'vitest';
import { rankSearchSuggestions } from './rank-suggestions';
import type { SearchSuggestionCandidate } from './types';

const CANDIDATES: SearchSuggestionCandidate[] = [
  {
    id: 'community-1',
    kind: 'community',
    label: 'Leadership Circle',
    query: 'Leadership Circle',
    searchText: 'leadership circle remote work',
    hint: 'Community',
  },
  {
    id: 'topic-1',
    kind: 'topic',
    label: 'Leadership',
    query: 'Leadership',
    searchText: 'leadership',
    hint: 'Topic',
  },
  {
    id: 'author-1',
    kind: 'author',
    label: 'Lea Thompson',
    query: 'Lea Thompson',
    searchText: 'lea thompson',
    hint: 'Author',
  },
];

describe('rankSearchSuggestions', () => {
  it('returns ranked matches for normalized query', () => {
    const results = rankSearchSuggestions(CANDIDATES, '  LEAD  ');

    expect(results.length).toBe(2);
    expect(results[0]?.id).toBe('community-1');
    expect(results[1]?.id).toBe('topic-1');
  });

  it('returns empty list for empty query', () => {
    const results = rankSearchSuggestions(CANDIDATES, '   ');
    expect(results).toEqual([]);
  });

  it('limits output length', () => {
    const results = rankSearchSuggestions(CANDIDATES, 'lea', 1);
    expect(results.length).toBe(1);
  });
});
