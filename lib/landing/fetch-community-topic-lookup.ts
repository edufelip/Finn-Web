import type { SupabaseClient } from '@supabase/supabase-js';
import type { CommunityTopicLabelLookup } from './community-topic-lookup';

type CommunityTopicRow = {
  id: number | string;
  topic_label: string | null;
};

function toNumber(value: number | string): number {
  const parsed = typeof value === 'number' ? value : Number(value);
  if (Number.isFinite(parsed)) {
    return parsed;
  }

  return 0;
}

function normalizeTopicLabel(topicLabel: string | null): string {
  return (topicLabel ?? '').trim();
}

export async function fetchCommunityTopicLabelLookupByIds(
  client: SupabaseClient,
  communityIds: readonly number[]
): Promise<CommunityTopicLabelLookup> {
  const dedupedIds = Array.from(
    new Set(
      communityIds
        .map((communityId) => Number(communityId))
        .filter((communityId) => Number.isFinite(communityId) && communityId > 0)
    )
  );

  if (!dedupedIds.length) {
    return {};
  }

  const { data, error } = await client
    .from('communities')
    .select('id, topic_label')
    .in('id', dedupedIds)
    .limit(dedupedIds.length);

  if (error || !Array.isArray(data)) {
    if (error) {
      console.error('[landing] communities topic lookup failed:', error.message);
    }
    return {};
  }

  const lookup: CommunityTopicLabelLookup = {};
  for (const row of data as CommunityTopicRow[]) {
    const communityId = toNumber(row.id);
    const topicLabel = normalizeTopicLabel(row.topic_label);

    if (!communityId || !topicLabel) {
      continue;
    }

    lookup[communityId] = topicLabel;
  }

  return lookup;
}
