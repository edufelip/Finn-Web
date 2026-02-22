'use client';

import { useCallback } from 'react';
import type { Session, SupabaseClient } from '@supabase/supabase-js';
import type { LandingFeedScope } from '../../../lib/landing/feed-scope';
import type { OptimisticPersistedPost, OptimisticPublishDraft } from '../../../lib/landing/optimistic-publish';

type ComposerCommunity = {
  id: number;
  title: string;
};

type UsePublishDiscussionInput = {
  client: SupabaseClient | null;
  session: Session | null;
  fallbackDisplayName: string;
  activeFeedScope: LandingFeedScope;
  onOptimisticCreate: (draft: OptimisticPublishDraft) => string;
  onOptimisticCommit: (clientId: string, persistedPost: OptimisticPersistedPost) => void;
  onOptimisticRollback: (clientId: string) => void;
  onBackgroundReconcile: (input: {
    feedScope: LandingFeedScope;
    clientId: string;
    persistedPostId: number | null;
  }) => void;
};

type PublishDiscussionInput = {
  content: string;
  selectedCommunity: ComposerCommunity;
};

type PublishDiscussionResult =
  | { ok: true; message: string }
  | { ok: false; message: string };

function normalizeMetadataString(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null;
  }

  const normalized = value.trim();
  return normalized ? normalized : null;
}

function resolveSessionDisplayName(session: Session | null, fallback: string): string {
  const metadata = session?.user?.user_metadata;
  return (
    normalizeMetadataString(metadata?.full_name) ??
    normalizeMetadataString(metadata?.name) ??
    normalizeMetadataString(metadata?.user_name) ??
    fallback
  );
}

function resolveSessionAvatarUrl(session: Session | null): string | null {
  const metadata = session?.user?.user_metadata;
  return normalizeMetadataString(metadata?.avatar_url) ?? normalizeMetadataString(metadata?.picture);
}

function toNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === 'string') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }

  return null;
}

export function usePublishDiscussion({
  client,
  session,
  fallbackDisplayName,
  activeFeedScope,
  onOptimisticCreate,
  onOptimisticCommit,
  onOptimisticRollback,
  onBackgroundReconcile,
}: UsePublishDiscussionInput) {
  const publishDiscussion = useCallback(
    async ({ content, selectedCommunity }: PublishDiscussionInput): Promise<PublishDiscussionResult> => {
      const currentUserId = session?.user?.id;
      if (!client || !currentUserId) {
        return { ok: false, message: 'Log in to publish discussions.' };
      }

      const normalizedContent = content.trim();
      if (!normalizedContent) {
        return { ok: false, message: 'Write a discussion before publishing.' };
      }

      const optimisticClientId = onOptimisticCreate({
        content: normalizedContent,
        communityId: selectedCommunity.id,
        communityTitle: selectedCommunity.title,
        userId: currentUserId,
        userName: resolveSessionDisplayName(session, fallbackDisplayName),
        userPhotoUrl: resolveSessionAvatarUrl(session),
        feedScope: activeFeedScope,
      });

      try {
        const { data, error } = await client
          .from('posts')
          .insert({
            content: normalizedContent,
            community_id: selectedCommunity.id,
            user_id: currentUserId,
          })
          .select('id, slug, created_at')
          .single();

        if (error) {
          onOptimisticRollback(optimisticClientId);
          return { ok: false, message: error.message };
        }

        const persistedPost: OptimisticPersistedPost = {
          id: data?.id,
          slug: data?.slug,
          createdAt: data?.created_at ?? null,
        };

        onOptimisticCommit(optimisticClientId, persistedPost);
        onBackgroundReconcile({
          feedScope: activeFeedScope,
          clientId: optimisticClientId,
          persistedPostId: toNumber(persistedPost.id),
        });

        return { ok: true, message: 'Discussion published.' };
      } catch {
        onOptimisticRollback(optimisticClientId);
        return { ok: false, message: 'Could not publish discussion right now. Try again.' };
      }
    },
    [
      activeFeedScope,
      client,
      fallbackDisplayName,
      onBackgroundReconcile,
      onOptimisticCommit,
      onOptimisticCreate,
      onOptimisticRollback,
      session,
    ]
  );

  return {
    publishDiscussion,
  };
}
