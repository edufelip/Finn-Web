type ComposerCommunity = {
  id: number;
};

type DeriveComposerGuidanceInput = {
  content: string;
  selectedCommunityId: number;
  availableCommunities: ComposerCommunity[];
};

export type ComposerGuidance = {
  minCharactersRequired: number;
  remainingCharacters: number;
  hasMinimumCharacters: boolean;
  hasSelectedCommunity: boolean;
  matchesPostingPolicy: boolean;
  isReadyToPublish: boolean;
};

export const COMPOSER_MIN_CHARACTERS = 3;

export function deriveComposerGuidance({
  content,
  selectedCommunityId,
  availableCommunities,
}: DeriveComposerGuidanceInput): ComposerGuidance {
  const contentLength = content.trim().length;
  const hasMinimumCharacters = contentLength >= COMPOSER_MIN_CHARACTERS;
  const remainingCharacters = Math.max(COMPOSER_MIN_CHARACTERS - contentLength, 0);
  const hasSelectedCommunity = selectedCommunityId > 0;
  const matchesPostingPolicy =
    selectedCommunityId > 0 && availableCommunities.some((community) => community.id === selectedCommunityId);

  return {
    minCharactersRequired: COMPOSER_MIN_CHARACTERS,
    remainingCharacters,
    hasMinimumCharacters,
    hasSelectedCommunity,
    matchesPostingPolicy,
    isReadyToPublish: hasMinimumCharacters && hasSelectedCommunity && matchesPostingPolicy,
  };
}
