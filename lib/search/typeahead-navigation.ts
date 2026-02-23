import type { SearchSuggestion } from './types';

export function clampActiveSuggestionIndex(index: number, totalSuggestions: number): number {
  if (totalSuggestions <= 0) {
    return -1;
  }

  if (index < 0) {
    return -1;
  }

  if (index >= totalSuggestions) {
    return totalSuggestions - 1;
  }

  return index;
}

export function getNextSuggestionIndexOnArrowDown(currentIndex: number, totalSuggestions: number): number {
  if (totalSuggestions <= 0) {
    return -1;
  }

  if (currentIndex < 0 || currentIndex >= totalSuggestions - 1) {
    return 0;
  }

  return currentIndex + 1;
}

export function getNextSuggestionIndexOnArrowUp(currentIndex: number, totalSuggestions: number): number {
  if (totalSuggestions <= 0) {
    return -1;
  }

  if (currentIndex <= 0 || currentIndex >= totalSuggestions) {
    return totalSuggestions - 1;
  }

  return currentIndex - 1;
}

export function selectSuggestionOnEnter(
  isOpen: boolean,
  activeIndex: number,
  suggestions: SearchSuggestion[]
): SearchSuggestion | null {
  if (!isOpen || activeIndex < 0 || activeIndex >= suggestions.length) {
    return null;
  }

  return suggestions[activeIndex] ?? null;
}
