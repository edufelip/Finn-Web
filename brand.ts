import type { CSSProperties } from 'react';
import { brand, lightColors } from './brand-tokens';

export { brand, lightColors };

export const brandCssVars = {
  '--brand-primary': lightColors.primary,
  '--brand-secondary': lightColors.secondary,
  '--brand-accent': lightColors.tertiary,
  '--brand-background': lightColors.background,
  '--brand-surface': lightColors.surface,
  '--brand-on-surface': lightColors.onSurface,
  '--brand-muted': lightColors.onSurfaceVariant,
  '--brand-outline': lightColors.outline,
} as CSSProperties;
