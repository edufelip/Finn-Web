import type { Metadata } from 'next';
import LinkFallback from '../../components/LinkFallback';

type RouteParams = {
  params: { id: string };
};

export function generateMetadata({ params }: RouteParams): Metadata {
  return {
    title: `Community ${params.id}`,
    description: 'Open this community in the Finn app to see the latest posts.',
  };
}

export default function CommunityPage() {
  return (
    <LinkFallback title="Open this community in Finn" subtitle="Communities come alive inside the app." />
  );
}
