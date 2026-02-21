'use client';

import { useEffect, useMemo, useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';

type ComposerCommunity = {
  id: number;
  title: string;
};

type UsePostingCommunitiesInput = {
  client: SupabaseClient | null;
  isAuthenticated: boolean;
  seedCommunities: ComposerCommunity[];
};

type UsePostingCommunitiesResult = {
  availableCommunities: ComposerCommunity[];
  selectedCommunityId: number;
  effectiveCommunityId: number;
  setSelectedCommunityId: (value: number) => void;
  resetToSeed: () => void;
};

export function usePostingCommunities({
  client,
  isAuthenticated,
  seedCommunities,
}: UsePostingCommunitiesInput): UsePostingCommunitiesResult {
  const [fetchedCommunities, setFetchedCommunities] = useState<ComposerCommunity[]>([]);
  const [selectedCommunityId, setSelectedCommunityId] = useState<number>(seedCommunities[0]?.id ?? 0);

  useEffect(() => {
    let active = true;
    if (!client || !isAuthenticated) {
      return () => {
        active = false;
      };
    }

    client
      .from('communities')
      .select('id, title')
      .order('created_at', { ascending: false })
      .limit(100)
      .then(({ data, error }) => {
        if (!active || error || !Array.isArray(data)) {
          return;
        }

        const normalized = data
          .map((row) => ({
            id: Number(row.id),
            title: typeof row.title === 'string' && row.title.trim() ? row.title.trim() : 'Untitled community',
          }))
          .filter((row) => Number.isFinite(row.id) && row.id > 0);

        if (normalized.length) {
          setFetchedCommunities(normalized);
        }
      });

    return () => {
      active = false;
    };
  }, [client, isAuthenticated]);

  const availableCommunities = useMemo(
    () => (fetchedCommunities.length ? fetchedCommunities : seedCommunities),
    [fetchedCommunities, seedCommunities]
  );

  const effectiveCommunityId = useMemo(() => {
    if (availableCommunities.some((community) => community.id === selectedCommunityId)) {
      return selectedCommunityId;
    }
    return availableCommunities[0]?.id ?? 0;
  }, [availableCommunities, selectedCommunityId]);

  return {
    availableCommunities,
    selectedCommunityId,
    effectiveCommunityId,
    setSelectedCommunityId,
    resetToSeed: () => setFetchedCommunities([]),
  };
}
