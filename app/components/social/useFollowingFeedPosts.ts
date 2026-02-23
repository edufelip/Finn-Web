'use client';

import { useEffect, useMemo, useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import {
  applyCommunityTopicLabelsToPosts,
  collectMissingCommunityTopicIds,
} from '../../../lib/landing/community-topic-lookup';
import { fetchCommunityTopicLabelLookupByIds } from '../../../lib/landing/fetch-community-topic-lookup';
import { mapLandingPostRow } from '../../../lib/landing/map-post-row';
import type { LandingPostRow } from '../../../lib/landing/map-post-row';
import type { LandingPost } from '../../../lib/landing/types';

type UseFollowingFeedPostsInput = {
  client: SupabaseClient | null;
  isAuthenticated: boolean;
  currentUserId: string | null;
  reloadToken?: number;
};

type UseFollowingFeedPostsResult = {
  posts: LandingPost[];
  isLoading: boolean;
  errorMessage: string | null;
};

const FOLLOWING_POST_LIMIT = 24;

export function useFollowingFeedPosts({
  client,
  isAuthenticated,
  currentUserId,
  reloadToken = 0,
}: UseFollowingFeedPostsInput): UseFollowingFeedPostsResult {
  const [posts, setPosts] = useState<LandingPost[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const canLoad = Boolean(client && isAuthenticated && currentUserId);

    if (!canLoad || !client) {
      return () => {
        active = false;
      };
    }

    const loadFollowingFeed = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      const { data, error } = await client.rpc('get_web_following_posts', {
        limit_count: FOLLOWING_POST_LIMIT,
        offset_count: 0,
      });

      if (!active) {
        return;
      }

      if (error || !Array.isArray(data)) {
        setPosts([]);
        setErrorMessage(error?.message ?? 'Failed to load following feed.');
        setIsLoading(false);
        return;
      }

      const normalizedPosts = (data as LandingPostRow[]).map(mapLandingPostRow);
      const missingCommunityTopicIds = collectMissingCommunityTopicIds(normalizedPosts, {});
      if (!missingCommunityTopicIds.length) {
        setPosts(normalizedPosts);
        setIsLoading(false);
        return;
      }

      const fetchedCommunityTopicLookup = await fetchCommunityTopicLabelLookupByIds(client, missingCommunityTopicIds);
      if (!active) {
        return;
      }

      const enrichedPosts = applyCommunityTopicLabelsToPosts(normalizedPosts, fetchedCommunityTopicLookup);
      setPosts(enrichedPosts);
      setIsLoading(false);
    };

    void loadFollowingFeed();

    return () => {
      active = false;
    };
  }, [client, currentUserId, isAuthenticated, reloadToken]);

  return useMemo(() => {
    const canRead = Boolean(client && isAuthenticated && currentUserId);
    if (!canRead) {
      return {
        posts: [],
        isLoading: false,
        errorMessage: null,
      };
    }

    return {
      posts,
      isLoading,
      errorMessage,
    };
  }, [client, currentUserId, errorMessage, isAuthenticated, isLoading, posts]);
}
