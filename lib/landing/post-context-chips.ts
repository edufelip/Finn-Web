import type { LandingFeedScope } from './feed-scope';
import { normalizeSearchQuery } from './filter-landing-data';
import { buildLandingFeedHref } from './sort-landing-posts';
import type { LandingPostSortMode } from './sort-landing-posts';

export type PostContextChipKind = 'community' | 'topic';

export type PostContextChip = {
  id: string;
  kind: PostContextChipKind;
  label: string;
  href: string;
};

type BuildPostContextChipsInput = {
  communityId: number;
  communityTitle: string;
  communityTopicLabel: string | null;
  sortMode: LandingPostSortMode;
  feedScope: LandingFeedScope | null;
};

function toChipQuery(rawValue: string): string {
  const normalized = normalizeSearchQuery(rawValue);
  return normalized || 'Community';
}

export function buildPostContextChips({
  communityId,
  communityTitle,
  communityTopicLabel,
  sortMode,
  feedScope,
}: BuildPostContextChipsInput): PostContextChip[] {
  const normalizedCommunityTitle = toChipQuery(communityTitle);
  const chips: PostContextChip[] = [
    {
      id: `community-${communityId}`,
      kind: 'community',
      label: normalizedCommunityTitle,
      href: buildLandingFeedHref({
        searchQuery: normalizedCommunityTitle,
        sortMode,
        feedScope,
      }),
    },
  ];

  const normalizedTopicLabel = normalizeSearchQuery(communityTopicLabel ?? '');
  if (normalizedTopicLabel) {
    chips.push({
      id: `topic-${communityId}-${normalizedTopicLabel.toLowerCase()}`,
      kind: 'topic',
      label: normalizedTopicLabel,
      href: buildLandingFeedHref({
        searchQuery: normalizedTopicLabel,
        sortMode,
        feedScope,
      }),
    });
  }

  return chips;
}
