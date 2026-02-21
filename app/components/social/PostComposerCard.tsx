'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import ComposerAuthPrompt from './ComposerAuthPrompt';
import ComposerPublishForm from './ComposerPublishForm';
import { useComposerAuth } from './useComposerAuth';
import { usePostingCommunities } from './usePostingCommunities';

type ComposerCommunity = {
  id: number;
  title: string;
};

type PostComposerCardProps = {
  communities: ComposerCommunity[];
};

type SubmitState = {
  status: 'idle' | 'pending' | 'success' | 'error';
  message: string;
};

export default function PostComposerCard({ communities }: PostComposerCardProps) {
  const router = useRouter();
  const auth = useComposerAuth();
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle', message: '' });
  const postingCommunities = usePostingCommunities({
    client: auth.client,
    isAuthenticated: auth.isAuthenticated,
    seedCommunities: communities,
  });

  const canSubmit =
    auth.isAuthenticated &&
    content.trim().length >= 3 &&
    postingCommunities.effectiveCommunityId > 0 &&
    postingCommunities.availableCommunities.length > 0;

  const handleMagicLinkSignIn = async () => {
    setSubmitState({ status: 'pending', message: 'Sending sign-in link...' });
    const result = await auth.sendMagicLink(email);
    setSubmitState({
      status: result.ok ? 'success' : 'error',
      message: result.message,
    });
  };

  const handleSignOut = async () => {
    await auth.signOut();
    postingCommunities.resetToSeed();
    setSubmitState({ status: 'idle', message: '' });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!auth.client || !canSubmit || !auth.session?.user?.id) {
      return;
    }

    setSubmitState({ status: 'pending', message: 'Publishing your post...' });
    const { error } = await auth.client.from('posts').insert({
      content: content.trim(),
      community_id: postingCommunities.effectiveCommunityId,
      user_id: auth.session.user.id,
    });

    if (error) {
      setSubmitState({ status: 'error', message: error.message });
      return;
    }

    setContent('');
    setSubmitState({ status: 'success', message: 'Post published. Refreshing feed...' });
    router.refresh();
  };

  return (
    <section className="rounded-2xl border border-white/70 bg-white/85 p-4 shadow-[0_14px_32px_rgba(15,23,42,0.08)] backdrop-blur">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[color:var(--foreground)]">Create a post</h2>
          <p className="text-sm text-[color:var(--muted)]">
            {auth.isAuthenticated
              ? `Signed in as ${auth.displayName}.`
              : 'Read is public. Writing requires authentication.'}
          </p>
        </div>
        {auth.isAuthenticated ? (
          <button
            type="button"
            onClick={handleSignOut}
            className="rounded-full border border-[color:var(--outline)] px-3 py-1.5 text-xs font-semibold text-[color:var(--foreground)] transition hover:bg-white"
          >
            Sign out
          </button>
        ) : null}
      </div>

      {auth.isLoadingAuth ? (
        <p className="text-sm text-[color:var(--muted)]">Loading authentication status...</p>
      ) : null}

      {!auth.isLoadingAuth && !auth.isAuthenticated ? (
        <ComposerAuthPrompt
          email={email}
          onEmailChange={setEmail}
          onSendMagicLink={handleMagicLinkSignIn}
        />
      ) : null}

      {!auth.isLoadingAuth && auth.isAuthenticated ? (
        <ComposerPublishForm
          communities={postingCommunities.availableCommunities}
          selectedCommunityId={postingCommunities.effectiveCommunityId}
          onCommunityChange={postingCommunities.setSelectedCommunityId}
          content={content}
          onContentChange={setContent}
          canSubmit={canSubmit}
          isSubmitting={submitState.status === 'pending'}
          onSubmit={handleSubmit}
        />
      ) : null}

      {submitState.message ? (
        <p
          className={`mt-3 text-sm ${
            submitState.status === 'error' ? 'text-rose-600' : 'text-[color:var(--muted)]'
          }`}
        >
          {submitState.message}
        </p>
      ) : null}
    </section>
  );
}
