import type { SupabaseClient } from '@supabase/supabase-js';
import { createSupabaseServerClient, hasPublicSupabaseEnv } from '../supabase/server-client';
import { buildSlugToken } from '../routing/slug-token';
import type { LandingCommunity, LandingData, LandingPost, LandingTopic } from './types';

type TopicRow = {
  id: number | string;
  label: string | null;
  icon: string | null;
  community_count: number | string | null;
};

type CommunityRow = {
  id: number | string;
  slug?: string | null;
  title: string | null;
  description: string | null;
  image_url: string | null;
  subscribers_count: number | string | null;
  posts_count: number | string | null;
  topic_label: string | null;
  created_at: string | null;
};

type PostRow = {
  id: number | string;
  slug?: string | null;
  content: string | null;
  image_url: string | null;
  created_at: string | null;
  community_id: number | string;
  community_slug?: string | null;
  community_title: string | null;
  community_image_url: string | null;
  user_id: string | null;
  user_name: string | null;
  user_photo_url: string | null;
  likes_count: number | string | null;
  comments_count: number | string | null;
};

const TOPIC_LIMIT = 10;
const COMMUNITY_LIMIT = 8;
const POST_LIMIT = 16;

function toNumber(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === 'string') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return 0;
}

function isHttpUrl(value: string | null | undefined): value is string {
  return typeof value === 'string' && /^https?:\/\//.test(value);
}

function toExcerpt(value: string | null, maxLength: number): string {
  const normalized = (value ?? '').replace(/\s+/g, ' ').trim();
  if (!normalized) {
    return 'No description yet.';
  }
  if (normalized.length <= maxLength) {
    return normalized;
  }
  return `${normalized.slice(0, maxLength - 1).trimEnd()}...`;
}

function mapTopic(row: TopicRow): LandingTopic {
  return {
    id: toNumber(row.id),
    label: row.label?.trim() || 'General',
    icon: row.icon?.trim() || 'topic',
    communityCount: toNumber(row.community_count),
  };
}

function mapCommunity(row: CommunityRow): LandingCommunity {
  const id = toNumber(row.id);
  const title = row.title?.trim() || 'Untitled community';

  return {
    id,
    slug: buildSlugToken(id, title, row.slug),
    title,
    description: toExcerpt(row.description, 120),
    imageUrl: isHttpUrl(row.image_url) ? row.image_url : null,
    subscribersCount: toNumber(row.subscribers_count),
    postsCount: toNumber(row.posts_count),
    topicLabel: row.topic_label?.trim() || null,
    createdAt: row.created_at,
  };
}

function mapPost(row: PostRow): LandingPost {
  const id = toNumber(row.id);
  const communityId = toNumber(row.community_id);
  const communityTitle = row.community_title?.trim() || 'Community';

  return {
    id,
    slug: buildSlugToken(id, row.content?.trim() || `post-${id}`, row.slug),
    content: toExcerpt(row.content, 260),
    imageUrl: isHttpUrl(row.image_url) ? row.image_url : null,
    createdAt: row.created_at,
    communityId,
    communitySlug: buildSlugToken(communityId, communityTitle, row.community_slug),
    communityTitle,
    communityImageUrl: isHttpUrl(row.community_image_url) ? row.community_image_url : null,
    userId: row.user_id ?? '',
    userName: row.user_name?.trim() || 'Community member',
    userPhotoUrl: isHttpUrl(row.user_photo_url) ? row.user_photo_url : null,
    likesCount: toNumber(row.likes_count),
    commentsCount: toNumber(row.comments_count),
  };
}

async function fetchTopics(client: SupabaseClient): Promise<LandingTopic[]> {
  const { data, error } = await client.rpc('get_popular_topics', { limit_count: TOPIC_LIMIT });
  if (error || !Array.isArray(data)) {
    if (error) {
      console.error('[landing] get_popular_topics failed:', error.message);
    }
    return [];
  }
  return (data as TopicRow[]).map(mapTopic);
}

async function fetchCommunities(client: SupabaseClient): Promise<LandingCommunity[]> {
  const { data, error } = await client.rpc('get_web_featured_communities', {
    limit_count: COMMUNITY_LIMIT,
  });
  if (error || !Array.isArray(data)) {
    if (error) {
      console.error('[landing] get_web_featured_communities failed:', error.message);
    }
    return [];
  }
  return (data as CommunityRow[]).map(mapCommunity);
}

async function fetchPosts(client: SupabaseClient): Promise<LandingPost[]> {
  const { data, error } = await client.rpc('get_web_featured_posts', {
    limit_count: POST_LIMIT,
    offset_count: 0,
  });
  if (error || !Array.isArray(data)) {
    if (error) {
      console.error('[landing] get_web_featured_posts failed:', error.message);
    }
    return [];
  }
  return (data as PostRow[]).map(mapPost);
}

export async function getLandingData(): Promise<LandingData> {
  const diagnostics: string[] = [];

  if (!hasPublicSupabaseEnv()) {
    diagnostics.push(
      'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. Add them to .env.local.'
    );
    return {
      topics: [],
      communities: [],
      posts: [],
      status: 'degraded',
      diagnostics,
    };
  }

  const client = createSupabaseServerClient();
  if (!client) {
    diagnostics.push('Failed to initialize Supabase client.');
    return {
      topics: [],
      communities: [],
      posts: [],
      status: 'degraded',
      diagnostics,
    };
  }

  const [topics, communities, posts] = await Promise.all([
    fetchTopics(client),
    fetchCommunities(client),
    fetchPosts(client),
  ]);

  const hasAnyContent = topics.length > 0 || communities.length > 0 || posts.length > 0;
  if (!hasAnyContent) {
    diagnostics.push('No public landing content returned by RPC endpoints.');
  }

  return {
    topics,
    communities,
    posts,
    status: hasAnyContent ? 'live' : 'empty',
    diagnostics,
  };
}
