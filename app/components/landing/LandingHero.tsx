import Image from 'next/image';
import { brand } from '../../../brand';

type StoreBadgeProps = {
  href: string;
  badgeSrc: string;
  badgeAlt: string;
  width: number;
  height: number;
};

type LandingHeroProps = {
  appStoreUrl: string;
  playStoreUrl: string;
};

function StoreBadge({ href, badgeSrc, badgeAlt, width, height }: StoreBadgeProps) {
  const isLive = Boolean(href);
  const baseClass =
    'inline-flex h-12 items-center justify-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:h-14';
  const stateClass = isLive ? 'hover:-translate-y-0.5' : 'cursor-not-allowed opacity-70';
  const wrapperClass = `${baseClass} ${stateClass}`;
  const badge = (
    <Image
      src={badgeSrc}
      alt={badgeAlt}
      width={width}
      height={height}
      className="h-full w-[132px] object-contain sm:w-[150px]"
      priority
    />
  );

  if (isLive) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={wrapperClass}
        aria-label={badgeAlt}
      >
        {badge}
      </a>
    );
  }

  return (
    <div aria-disabled="true" className={wrapperClass} aria-label={badgeAlt}>
      {badge}
    </div>
  );
}

export default function LandingHero({ appStoreUrl, playStoreUrl }: LandingHeroProps) {
  return (
    <header className="flex flex-col gap-10">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-[0_20px_40px_rgba(15,23,42,0.08)]">
          <Image
            src="/icon.png"
            alt={`${brand.name} logo`}
            width={36}
            height={36}
            priority
            className="rounded-full"
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">Finn Social</p>
          <p className="text-lg font-semibold text-[color:var(--foreground)]">{brand.domain}</p>
        </div>
      </div>

      <div className="max-w-4xl">
        <h1 className="text-4xl font-semibold leading-tight text-[color:var(--foreground)] md:text-6xl">
          Discover communities and posts that deserve your attention.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-[color:var(--muted)] md:text-xl">
          {brand.name} brings together thoughtful communities, ranked discussions, and real people
          building signal over noise.
        </p>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <StoreBadge
          href={appStoreUrl}
          badgeSrc="/badges/app-store.svg"
          badgeAlt="Download on the App Store"
          width={120}
          height={40}
        />
        <StoreBadge
          href={playStoreUrl}
          badgeSrc="/badges/google-play.png"
          badgeAlt="Get it on Google Play"
          width={172}
          height={60}
        />
      </div>
    </header>
  );
}
