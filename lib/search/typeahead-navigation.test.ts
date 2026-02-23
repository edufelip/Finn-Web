import { describe, expect, it } from 'vitest';
import {
  clampActiveSuggestionIndex,
  getNextSuggestionIndexOnArrowDown,
  getNextSuggestionIndexOnArrowUp,
  selectSuggestionOnEnter,
} from './typeahead-navigation';
import type { SearchSuggestion } from './types';

const SUGGESTIONS: SearchSuggestion[] = [
  {
    id: 'community-1',
    kind: 'community',
    label: 'Leadership Circle',
    query: 'Leadership Circle',
    hint: 'Community',
  },
  {
    id: 'topic-1',
    kind: 'topic',
    label: 'Leadership',
    query: 'Leadership',
    hint: 'Topic',
  },
  {
    id: 'author-1',
    kind: 'author',
    label: 'Lea Thompson',
    query: 'Lea Thompson',
    hint: 'Author',
  },
];

describe('typeahead-navigation', () => {
  it('clamps active index to list boundaries', () => {
    expect(clampActiveSuggestionIndex(-3, 3)).toBe(-1);
    expect(clampActiveSuggestionIndex(9, 3)).toBe(2);
    expect(clampActiveSuggestionIndex(1, 3)).toBe(1);
    expect(clampActiveSuggestionIndex(0, 0)).toBe(-1);
  });

  it('cycles down and up through suggestion indexes', () => {
    expect(getNextSuggestionIndexOnArrowDown(-1, 3)).toBe(0);
    expect(getNextSuggestionIndexOnArrowDown(0, 3)).toBe(1);
    expect(getNextSuggestionIndexOnArrowDown(2, 3)).toBe(0);
    expect(getNextSuggestionIndexOnArrowUp(-1, 3)).toBe(2);
    expect(getNextSuggestionIndexOnArrowUp(2, 3)).toBe(1);
    expect(getNextSuggestionIndexOnArrowUp(0, 3)).toBe(2);
  });

  it('selects only valid active suggestion when enter is pressed', () => {
    expect(selectSuggestionOnEnter(false, 0, SUGGESTIONS)).toBeNull();
    expect(selectSuggestionOnEnter(true, -1, SUGGESTIONS)).toBeNull();
    expect(selectSuggestionOnEnter(true, 10, SUGGESTIONS)).toBeNull();
    expect(selectSuggestionOnEnter(true, 1, SUGGESTIONS)).toEqual(SUGGESTIONS[1]);
  });
});
