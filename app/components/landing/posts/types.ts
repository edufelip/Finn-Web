import type { LandingOptimisticPost } from '../../../../lib/landing/optimistic-publish';
import type { LandingPost } from '../../../../lib/landing/types';

export type LandingFeedPost = LandingPost | LandingOptimisticPost;

export function isOptimisticPost(post: LandingFeedPost): post is LandingOptimisticPost {
  return typeof (post as LandingOptimisticPost).clientId === 'string';
}
