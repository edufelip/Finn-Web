export const SEARCH_SUGGESTION_KINDS = ['community', 'topic', 'author', 'recent'] as const;

export type SearchSuggestionKind = (typeof SEARCH_SUGGESTION_KINDS)[number];

export type SearchSuggestionCandidateKind = Exclude<SearchSuggestionKind, 'recent'>;

export type SearchSuggestionCandidate = {
  id: string;
  kind: SearchSuggestionCandidateKind;
  label: string;
  query: string;
  searchText: string;
  hint: string;
};

export type SearchSuggestion = {
  id: string;
  kind: SearchSuggestionKind;
  label: string;
  query: string;
  hint: string;
};

export type RecentSearchEntry = {
  query: string;
  timestampMs: number;
};
