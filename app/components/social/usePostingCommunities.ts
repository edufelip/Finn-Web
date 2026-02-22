'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';

type ComposerCommunity = {
  id: number;
  title: string;
};

type UsePostingCommunitiesInput = {
  client: SupabaseClient | null;
  isAuthenticated: boolean;
  currentUserId: string | null;
  seedCommunities: ComposerCommunity[];
};

type UsePostingCommunitiesResult = {
  availableCommunities: ComposerCommunity[];
  selectedCommunityId: number;
  effectiveCommunityId: number;
  isLoadingCommunities: boolean;
  loadError: string | null;
  setSelectedCommunityId: (value: number) => void;
  reloadFollowedCommunities: () => void;
  resetToSeed: () => void;
};

type SubscriptionRow = {
  community_id: number | string | null;
};

type CommunityRow = {
  id: number | string;
  title: string | null;
};

function toCommunityId(value: number | string | null): number {
  const parsed = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(parsed)) {
    return 0;
  }
  return parsed;
}

export function usePostingCommunities({
  client,
  isAuthenticated,
  currentUserId,
  seedCommunities,
}: UsePostingCommunitiesInput): UsePostingCommunitiesResult {
  const [fetchedCommunities, setFetchedCommunities] = useState<ComposerCommunity[]>([]);
  const [selectedCommunityId, setSelectedCommunityId] = useState<number>(seedCommunities[0]?.id ?? 0);
  const [isLoadingFollowedCommunities, setIsLoadingFollowedCommunities] = useState(false);
  const [followedCommunitiesLoadError, setFollowedCommunitiesLoadError] = useState<string | null>(null);
  const [reloadCounter, setReloadCounter] = useState(0);

  useEffect(() => {
    let active = true;
    if (!client || !isAuthenticated || !currentUserId) {
      return () => {
        active = false;
      };
    }

    const loadFollowedCommunities = async () => {
      try {
        if (!active) {
          return;
        }
        setIsLoadingFollowedCommunities(true);
        setFollowedCommunitiesLoadError(null);

        const { data: subscriptionRows, error: subscriptionError } = await client
          .from('subscriptions')
          .select('community_id')
          .eq('user_id', currentUserId)
          .limit(200);

        if (!active) {
          return;
        }

        if (subscriptionError || !Array.isArray(subscriptionRows)) {
          setFollowedCommunitiesLoadError(subscriptionError?.message ?? 'Failed to load followed communities.');
          setFetchedCommunities([]);
          setIsLoadingFollowedCommunities(false);
          return;
        }

        const followedCommunityIds = Array.from(
          new Set(
            (subscriptionRows as SubscriptionRow[])
              .map((row) => toCommunityId(row.community_id))
              .filter((communityId) => communityId > 0)
          )
        );

        if (!followedCommunityIds.length) {
          setFetchedCommunities([]);
          setIsLoadingFollowedCommunities(false);
          return;
        }

        const { data: communityRows, error: communitiesError } = await client
          .from('communities')
          .select('id, title')
          .in('id', followedCommunityIds)
          .order('title', { ascending: true })
          .limit(200);

        if (!active) {
          return;
        }

        if (communitiesError || !Array.isArray(communityRows)) {
          setFollowedCommunitiesLoadError(communitiesError?.message ?? 'Failed to load followed communities.');
          setFetchedCommunities([]);
          setIsLoadingFollowedCommunities(false);
          return;
        }

        const normalized = (communityRows as CommunityRow[])
          .map((row) => ({
            id: toCommunityId(row.id),
            title: typeof row.title === 'string' && row.title.trim() ? row.title.trim() : 'Untitled community',
          }))
          .filter((row) => Number.isFinite(row.id) && row.id > 0);

        setFetchedCommunities(normalized);
        setIsLoadingFollowedCommunities(false);
      } catch {
        if (!active) {
          return;
        }
        setFollowedCommunitiesLoadError('Failed to load followed communities.');
        setFetchedCommunities([]);
        setIsLoadingFollowedCommunities(false);
      }
    };

    void loadFollowedCommunities();

    return () => {
      active = false;
    };
  }, [client, currentUserId, isAuthenticated, reloadCounter]);

  const availableCommunities = useMemo(
    () => (isAuthenticated ? fetchedCommunities : seedCommunities),
    [fetchedCommunities, isAuthenticated, seedCommunities]
  );

  const effectiveCommunityId = useMemo(() => {
    if (availableCommunities.some((community) => community.id === selectedCommunityId)) {
      return selectedCommunityId;
    }
    return availableCommunities[0]?.id ?? 0;
  }, [availableCommunities, selectedCommunityId]);

  const reloadFollowedCommunities = useCallback(() => {
    setReloadCounter((value) => value + 1);
  }, []);

  const resetToSeed = useCallback(() => {
    setFetchedCommunities([]);
    setSelectedCommunityId(seedCommunities[0]?.id ?? 0);
    setFollowedCommunitiesLoadError(null);
    setIsLoadingFollowedCommunities(false);
  }, [seedCommunities]);

  return useMemo(
    () => ({
      availableCommunities,
      selectedCommunityId,
      effectiveCommunityId,
      isLoadingCommunities: isAuthenticated ? isLoadingFollowedCommunities : false,
      loadError: isAuthenticated ? followedCommunitiesLoadError : null,
      setSelectedCommunityId,
      reloadFollowedCommunities,
      resetToSeed,
    }),
    [
      availableCommunities,
      effectiveCommunityId,
      followedCommunitiesLoadError,
      isAuthenticated,
      isLoadingFollowedCommunities,
      reloadFollowedCommunities,
      resetToSeed,
      selectedCommunityId,
    ]
  );
}
