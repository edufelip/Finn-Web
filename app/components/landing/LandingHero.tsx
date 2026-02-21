import Image from 'next/image';
import Link from 'next/link';
import ThemeToggle from '../ThemeToggle';
import { brand } from '../../../brand';

type LandingHeroProps = {
  appStoreUrl: string;
  playStoreUrl: string;
};

export default function LandingHero({ appStoreUrl, playStoreUrl }: LandingHeroProps) {
  const primaryStoreUrl = appStoreUrl || playStoreUrl;

  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--outline)] bg-[color:var(--surface)] shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
      <div className="mx-auto flex h-16 w-full max-w-[100rem] items-center justify-between gap-2 px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[color:var(--primary)] shadow-[0_3px_10px_rgba(31,127,224,0.35)]">
              <Image
                src="/icon.png"
                alt={`${brand.name} logo`}
                width={24}
                height={24}
                priority
                className="rounded-full"
              />
            </div>
            <div>
              <p className="text-[15px] font-semibold leading-none text-[color:var(--foreground)]">{brand.name}</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted)]">Social feed</p>
            </div>
          </Link>
        </div>

        <label className="relative hidden w-full max-w-lg md:block">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--muted)]">
            Search
          </span>
          <input
            type="text"
            placeholder="Find communities, topics, and posts"
            className="h-10 w-full rounded-full border border-transparent bg-[color:var(--background)] pl-24 pr-4 text-[13px] text-[color:var(--foreground)] shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] outline-none transition placeholder:text-[color:var(--muted)]/80 focus:border-[color:var(--primary)] focus:bg-[color:var(--surface)]"
          />
        </label>

        <div className="flex items-center gap-1.5">
          <a
            href="#composer"
            className="hidden rounded-full border border-[color:var(--outline)] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--foreground)] transition hover:border-[color:var(--primary)] sm:inline-flex"
          >
            Write
          </a>
          <ThemeToggle />
          {primaryStoreUrl ? (
            <a
              href={primaryStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[color:var(--primary)] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition hover:brightness-110"
            >
              Get app
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="cursor-not-allowed rounded-full bg-[color:var(--outline)] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80"
            >
              Get app
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
