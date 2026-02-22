'use client';

type RecommendationCommunity = {
  id: number;
  title: string;
};

type ComposerFollowRecommendationsProps = {
  communities: RecommendationCommunity[];
  pendingCommunityId: number | null;
  onJoin: (communityId: number) => void | Promise<void>;
};

export default function ComposerFollowRecommendations({
  communities,
  pendingCommunityId,
  onJoin,
}: ComposerFollowRecommendationsProps) {
  if (!communities.length) {
    return (
      <p className="text-sm text-[color:var(--muted)]">
        Follow at least one community to start a discussion.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-[color:var(--muted)]">Join a top trending community to start posting.</p>
      <div className="space-y-2">
        {communities.map((community) => {
          const isPending = pendingCommunityId === community.id;

          return (
            <div
              key={community.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-[color:var(--outline)] bg-[color:var(--background)] px-3 py-2"
            >
              <p className="line-clamp-1 text-sm font-medium text-[color:var(--foreground)]">{community.title}</p>
              <button
                type="button"
                onClick={() => onJoin(community.id)}
                disabled={Boolean(pendingCommunityId)}
                className="rounded-full bg-[color:var(--primary)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isPending ? 'Joining...' : 'Join'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
