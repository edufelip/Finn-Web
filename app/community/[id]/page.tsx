import type { Metadata } from 'next';
import { permanentRedirect } from 'next/navigation';
import LinkFallback from '../../components/LinkFallback';
import { resolveCommunityRedirectSlug } from '../../../lib/routing/resolve-community-slug';

type RouteParams = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Community ${id}`,
    description: 'This legacy path redirects to the canonical community URL.',
  };
}

export default async function CommunityPage({ params }: RouteParams) {
  const { id } = await params;
  const normalizedId = id.trim();

  if (!normalizedId) {
    return (
      <LinkFallback title="Open this community in Finn" subtitle="Communities come alive inside the app." />
    );
  }

  const canonicalSlug = await resolveCommunityRedirectSlug(normalizedId);
  permanentRedirect(`/r/${encodeURIComponent(canonicalSlug)}`);
}
