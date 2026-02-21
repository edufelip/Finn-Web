type LandingStatusNoteProps = {
  status: 'live' | 'degraded' | 'empty';
  diagnostics: string[];
};

export default function LandingStatusNote({ status, diagnostics }: LandingStatusNoteProps) {
  if (status === 'live' || !diagnostics.length) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-amber-300/70 bg-amber-100/80 px-3.5 py-2.5 text-sm text-amber-900 sm:px-4 sm:py-3 2xl:px-5 2xl:py-3.5">
      <p className="font-semibold leading-[1.35] 2xl:leading-[1.45]">
        {status === 'degraded' ? 'Landing is in setup mode.' : 'No public content available yet.'}
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5 leading-[1.4] 2xl:leading-[1.5]">
        {diagnostics.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
