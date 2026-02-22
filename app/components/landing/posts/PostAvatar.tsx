import Image from 'next/image';

type PostAvatarProps = {
  imageUrl: string | null;
  label: string;
};

export default function PostAvatar({ imageUrl, label }: PostAvatarProps) {
  if (!imageUrl) {
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--secondary)]/15 text-xs font-semibold text-[color:var(--foreground)]">
        {label.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <Image
      src={imageUrl}
      alt={`${label} avatar`}
      width={36}
      height={36}
      className="h-9 w-9 rounded-full object-cover"
      loading="lazy"
    />
  );
}
