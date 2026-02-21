import type { Metadata } from 'next';
import LinkFallback from '../../components/LinkFallback';
import { extractTokenId } from '../../../lib/routing/slug-token';

type RouteParams = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { id } = await params;
  const normalizedId = id.trim();
  const postId = extractTokenId(normalizedId);

  return {
    title: `Post ${postId ?? normalizedId}`,
    description: 'Open this post in the Finn app to join the conversation.',
  };
}

export default function PostPage() {
  return <LinkFallback title="Open this post in Finn" subtitle="Posts are best experienced in the app." />;
}
