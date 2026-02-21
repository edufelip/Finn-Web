import Image from 'next/image';

type FeedDownloadCardProps = {
  id?: string;
  appStoreUrl: string;
  playStoreUrl: string;
};

type AppBadgeProps = {
  href: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

function AppBadge({ href, src, alt, width, height }: AppBadgeProps) {
  const isLive = Boolean(href);
  const badgeImage = (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className="h-10 w-auto object-contain"
      loading="lazy"
    />
  );

  if (!isLive) {
    return (
      <div className="inline-flex h-10 items-center rounded-lg bg-white/20 px-2 opacity-70" aria-disabled="true">
        {badgeImage}
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-10 items-center rounded-lg bg-white/20 px-2 transition hover:bg-white/30"
      aria-label={alt}
    >
      {badgeImage}
    </a>
  );
}

export default function FeedDownloadCard({ id, appStoreUrl, playStoreUrl }: FeedDownloadCardProps) {
  return (
    <section
      id={id}
      className="relative overflow-hidden rounded-2xl border border-[color:var(--outline)] bg-[color:var(--primary)] p-3.5 text-white shadow-[0_10px_24px_rgba(15,23,42,0.2)] sm:p-4 2xl:p-5"
    >
      <div className="relative z-10">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">Finn mobile</p>
        <h2 className="mt-2 text-lg font-semibold leading-[1.25] 2xl:leading-[1.3]">
          Join the conversation from anywhere.
        </h2>
        <p className="mt-2 text-[13px] leading-[1.45] text-white/85 2xl:leading-[1.58]">
          Keep up with your communities and publish posts in seconds.
        </p>
        <div className="mt-3.5 flex flex-wrap gap-2">
          <AppBadge
            href={appStoreUrl}
            src="/badges/app-store.svg"
            alt="Download on the App Store"
            width={120}
            height={40}
          />
          <AppBadge
            href={playStoreUrl}
            src="/badges/google-play.png"
            alt="Get it on Google Play"
            width={146}
            height={40}
          />
        </div>
      </div>
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-white/15" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-24 w-24 rounded-full bg-white/15" />
    </section>
  );
}
