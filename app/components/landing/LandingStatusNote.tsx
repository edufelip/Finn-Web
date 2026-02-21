type LandingStatusNoteProps = {
  status: 'live' | 'degraded' | 'empty';
  diagnostics: string[];
};

export default function LandingStatusNote({ status, diagnostics }: LandingStatusNoteProps) {
  if (status === 'live' || !diagnostics.length) {
    return null;
  }

  return (
    <section className="rounded-3xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
      <p className="font-semibold">
        {status === 'degraded' ? 'Landing is in setup mode.' : 'No public content available yet.'}
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {diagnostics.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
