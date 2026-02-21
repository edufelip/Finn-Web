import { createSupabaseServerClient } from '../supabase/server-client';
import { extractTokenId } from './slug-token';

export async function resolveCommunityRedirectSlug(value: string): Promise<string> {
  const normalized = value.trim();
  if (!normalized) {
    return normalized;
  }

  const communityId = extractTokenId(normalized);
  if (!communityId) {
    return normalized;
  }

  const client = createSupabaseServerClient();
  if (!client) {
    return String(communityId);
  }

  const { data, error } = await client.rpc('get_web_community_slug', { community_id: communityId });
  if (error) {
    console.error('[routing] get_web_community_slug failed:', error.message);
    return String(communityId);
  }

  if (typeof data === 'string' && data.trim()) {
    return data.trim();
  }

  return String(communityId);
}
