import type { CSSProperties } from 'react';

type SkeletonTone = 'default' | 'inverse';

type SkeletonBlockProps = {
  className?: string;
  style?: CSSProperties;
  tone?: SkeletonTone;
};

export default function SkeletonBlock({ className = '', style, tone = 'default' }: SkeletonBlockProps) {
  const toneClass = tone === 'inverse' ? 'finn-skeleton-inverse' : '';
  return (
    <span
      aria-hidden="true"
      className={`finn-skeleton ${toneClass} block ${className}`.trim()}
      style={style}
    />
  );
}
