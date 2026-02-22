'use client';

import { useCallback, useMemo, useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';

type UseFollowCommunityInput = {
  client: SupabaseClient | null;
  userId: string | null;
};

type FollowCommunityResult = {
  ok: boolean;
  alreadyFollowing: boolean;
  message: string;
};

type UseFollowCommunityResult = {
  pendingCommunityId: number | null;
  followCommunity: (communityId: number) => Promise<FollowCommunityResult>;
};

export function useFollowCommunity({ client, userId }: UseFollowCommunityInput): UseFollowCommunityResult {
  const [pendingCommunityId, setPendingCommunityId] = useState<number | null>(null);

  const followCommunity = useCallback(
    async (communityId: number): Promise<FollowCommunityResult> => {
      if (!client || !userId || communityId <= 0) {
        return {
          ok: false,
          alreadyFollowing: false,
          message: 'Follow is unavailable right now. Try again in a moment.',
        };
      }

      setPendingCommunityId(communityId);

      try {
        const { error } = await client.from('subscriptions').insert({
          user_id: userId,
          community_id: communityId,
        });

        if (!error) {
          return {
            ok: true,
            alreadyFollowing: false,
            message: 'Joined community. You can publish your discussion now.',
          };
        }

        // Unique violation means user already follows this community. Keep flow idempotent.
        if (error.code === '23505') {
          return {
            ok: true,
            alreadyFollowing: true,
            message: 'Already following this community. You can publish your discussion now.',
          };
        }

        return {
          ok: false,
          alreadyFollowing: false,
          message: error.message,
        };
      } catch {
        return {
          ok: false,
          alreadyFollowing: false,
          message: 'Failed to join community. Try again.',
        };
      } finally {
        setPendingCommunityId(null);
      }
    },
    [client, userId]
  );

  return useMemo(
    () => ({
      pendingCommunityId,
      followCommunity,
    }),
    [followCommunity, pendingCommunityId]
  );
}
