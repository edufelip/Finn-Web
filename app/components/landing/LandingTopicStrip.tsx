import type { LandingTopic } from '../../../lib/landing/types';

type LandingTopicStripProps = {
  topics: LandingTopic[];
};

function topicLabel(topic: LandingTopic): string {
  if (topic.communityCount <= 0) {
    return topic.label;
  }
  return `${topic.label} · ${topic.communityCount}`;
}

export default function LandingTopicStrip({ topics }: LandingTopicStripProps) {
  if (!topics.length) {
    return null;
  }

  return (
    <section className="rounded-3xl border border-white/60 bg-white/75 p-5 shadow-[0_20px_40px_rgba(15,23,42,0.06)] backdrop-blur">
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h2 className="text-xl font-semibold text-[color:var(--foreground)]">Popular Topics</h2>
        <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">
          Trending now
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {topics.map((topic) => (
          <span
            key={topic.id}
            className="rounded-full border border-[color:var(--outline)] bg-white px-4 py-2 text-sm text-[color:var(--foreground)]"
          >
            {topicLabel(topic)}
          </span>
        ))}
      </div>
    </section>
  );
}
