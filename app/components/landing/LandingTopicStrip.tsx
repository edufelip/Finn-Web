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
    <section className="rounded-2xl border border-[color:var(--outline)] bg-[color:var(--surface)] p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.08)] sm:p-4 2xl:p-5">
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h2 className="text-[13px] font-semibold text-[color:var(--foreground)]">Popular Topics</h2>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
          Trending now
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {topics.map((topic) => (
          <span
            key={topic.id}
            className="rounded-full border border-[color:var(--outline)] bg-[color:var(--background)] px-3 py-1 text-[11px] font-medium leading-[1.35] text-[color:var(--foreground)] 2xl:py-1.5 2xl:leading-[1.45]"
          >
            {topicLabel(topic)}
          </span>
        ))}
      </div>
    </section>
  );
}
