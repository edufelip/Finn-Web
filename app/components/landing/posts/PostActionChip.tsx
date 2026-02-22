import Link from 'next/link';

type PostActionChipProps = {
  href: string;
  disabled: boolean;
  label: string;
};

const BASE_CLASS_NAME =
  'rounded-full border border-[color:var(--outline)] bg-[color:var(--background)] px-3 py-1.5 text-[11px] font-semibold text-[color:var(--foreground)]';

export default function PostActionChip({ href, disabled, label }: PostActionChipProps) {
  if (disabled) {
    return (
      <span aria-disabled="true" className={`${BASE_CLASS_NAME} cursor-not-allowed opacity-65`}>
        {label}
      </span>
    );
  }

  return (
    <Link href={href} className={`${BASE_CLASS_NAME} transition hover:border-[color:var(--primary)]`}>
      {label}
    </Link>
  );
}
