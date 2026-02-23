'use client';

import type { FormEvent } from 'react';
import ComposerFollowRecommendations from './ComposerFollowRecommendations';
import ComposerPublishForm from './ComposerPublishForm';
import type { ComposerGuidance } from './composer-guidance';
import ComposerPublishFormSkeleton from './skeletons/ComposerPublishFormSkeleton';

type ComposerCommunity = {
  id: number;
  title: string;
};

type ComposerAuthenticatedPanelProps = {
  isLoadingCommunities: boolean;
  loadError: string | null;
  availableCommunities: ComposerCommunity[];
  topTrendingCommunities: ComposerCommunity[];
  pendingCommunityId: number | null;
  onJoinCommunity: (communityId: number) => void | Promise<void>;
  selectedCommunityId: number;
  onCommunityChange: (value: number) => void;
  content: string;
  onContentChange: (value: string) => void;
  guidance: ComposerGuidance;
  canSubmit: boolean;
  isSubmitting: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void | Promise<void>;
};

export default function ComposerAuthenticatedPanel({
  isLoadingCommunities,
  loadError,
  availableCommunities,
  topTrendingCommunities,
  pendingCommunityId,
  onJoinCommunity,
  selectedCommunityId,
  onCommunityChange,
  content,
  onContentChange,
  guidance,
  canSubmit,
  isSubmitting,
  onSubmit,
}: ComposerAuthenticatedPanelProps) {
  if (isLoadingCommunities) {
    return <ComposerPublishFormSkeleton />;
  }

  if (loadError) {
    return <p className="text-sm text-rose-600">{loadError}</p>;
  }

  if (!availableCommunities.length) {
    return (
      <ComposerFollowRecommendations
        communities={topTrendingCommunities}
        pendingCommunityId={pendingCommunityId}
        onJoin={onJoinCommunity}
      />
    );
  }

  return (
    <ComposerPublishForm
      communities={availableCommunities}
      selectedCommunityId={selectedCommunityId}
      onCommunityChange={onCommunityChange}
      content={content}
      onContentChange={onContentChange}
      guidance={guidance}
      canSubmit={canSubmit}
      isSubmitting={isSubmitting}
      onSubmit={onSubmit}
    />
  );
}
