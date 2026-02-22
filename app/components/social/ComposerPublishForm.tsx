'use client';

import type { FormEvent } from 'react';
import ComposerGuidanceList from './ComposerGuidanceList';
import type { ComposerGuidance } from './composer-guidance';

type ComposerCommunity = {
  id: number;
  title: string;
};

type ComposerPublishFormProps = {
  communities: ComposerCommunity[];
  selectedCommunityId: number;
  onCommunityChange: (value: number) => void;
  content: string;
  onContentChange: (value: string) => void;
  guidance: ComposerGuidance;
  canSubmit: boolean;
  isSubmitting: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void | Promise<void>;
};

export default function ComposerPublishForm({
  communities,
  selectedCommunityId,
  onCommunityChange,
  content,
  onContentChange,
  guidance,
  canSubmit,
  isSubmitting,
  onSubmit,
}: ComposerPublishFormProps) {
  if (!communities.length) {
    return null;
  }

  return (
    <form className="space-y-3" onSubmit={onSubmit}>
      <label className="block text-[13px] font-medium text-[color:var(--foreground)]">
        Community
        <select
          value={selectedCommunityId}
          onChange={(event) => onCommunityChange(Number(event.target.value))}
          className="mt-2 w-full rounded-xl border border-[color:var(--outline)] bg-[color:var(--surface)] px-3 py-2 text-[13px] text-[color:var(--foreground)] outline-none transition focus:border-[color:var(--primary)]"
        >
          {communities.map((community) => (
            <option key={community.id} value={community.id}>
              {community.title}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-[13px] font-medium text-[color:var(--foreground)]">
        Discussion
        <textarea
          value={content}
          onChange={(event) => onContentChange(event.target.value)}
          placeholder="Share something useful with this community..."
          rows={4}
          className="mt-2 w-full resize-y rounded-xl border border-[color:var(--outline)] bg-[color:var(--surface)] px-3 py-2 text-[13px] leading-relaxed text-[color:var(--foreground)] outline-none transition placeholder:text-[color:var(--muted)]/80 focus:border-[color:var(--primary)]"
        />
      </label>

      <ComposerGuidanceList guidance={guidance} />

      <button
        type="submit"
        disabled={!canSubmit || isSubmitting}
        className="rounded-full bg-[color:var(--secondary)] px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? 'Publishing...' : 'Publish discussion'}
      </button>
    </form>
  );
}
