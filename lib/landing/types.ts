export type LandingTopic = {
  id: number;
  label: string;
  icon: string;
  communityCount: number;
};

export type LandingCommunity = {
  id: number;
  slug: string;
  title: string;
  description: string;
  imageUrl: string | null;
  subscribersCount: number;
  postsCount: number;
  topicLabel: string | null;
  createdAt: string | null;
};

export type LandingPost = {
  id: number;
  slug: string;
  content: string;
  imageUrl: string | null;
  createdAt: string | null;
  communityId: number;
  communitySlug: string;
  communityTitle: string;
  communityTopicLabel: string | null;
  communityImageUrl: string | null;
  userId: string;
  userName: string;
  userPhotoUrl: string | null;
  likesCount: number;
  commentsCount: number;
};

export type LandingData = {
  topics: LandingTopic[];
  communities: LandingCommunity[];
  posts: LandingPost[];
  status: 'live' | 'degraded' | 'empty';
  diagnostics: string[];
};
