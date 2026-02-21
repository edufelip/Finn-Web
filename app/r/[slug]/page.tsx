import type { Metadata } from 'next';
import LinkFallback from '../../components/LinkFallback';

type RouteParams = {
  params: Promise<{ slug: string }>;
};

function toDisplayHandle(value: string): string {
  const normalized = value.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
  const withoutIdPrefix = normalized.replace(/^\d+-?/, '');
  return withoutIdPrefix || normalized || 'community';
}

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { slug } = await params;
  const handle = toDisplayHandle(slug);

  return {
    title: `r/${handle}`,
    description: `Open r/${handle} in the Finn app to see the latest posts.`,
  };
}

export default async function CommunitySlugPage({ params }: RouteParams) {
  const { slug } = await params;
  const handle = toDisplayHandle(slug);

  return (
    <LinkFallback
      title={`Open r/${handle} in Finn`}
      subtitle="Communities come alive inside the app."
    />
  );
}
