import type { CSSProperties } from 'react';
import { brand, darkColors, lightColors } from './brand-tokens';

export { brand, darkColors, lightColors };

export const brandCssVars = {
  '--brand-light-primary': lightColors.primary,
  '--brand-light-secondary': lightColors.secondary,
  '--brand-light-accent': lightColors.tertiary,
  '--brand-light-background': lightColors.background,
  '--brand-light-surface': lightColors.surface,
  '--brand-light-on-surface': lightColors.onSurface,
  '--brand-light-muted': lightColors.onSurfaceVariant,
  '--brand-light-outline': lightColors.outline,
  '--brand-dark-primary': darkColors.primary,
  '--brand-dark-secondary': darkColors.secondary,
  '--brand-dark-accent': darkColors.tertiary,
  '--brand-dark-background': darkColors.background,
  '--brand-dark-surface': darkColors.surface,
  '--brand-dark-on-surface': darkColors.onSurface,
  '--brand-dark-muted': darkColors.onSurfaceVariant,
  '--brand-dark-outline': darkColors.outline,
} as CSSProperties;
