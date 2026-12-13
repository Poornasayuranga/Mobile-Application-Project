export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

/** Minimum touch target: 48 dp (Android) which also satisfies 44 pt (iOS). */
export const touchTarget = 48;

/** Forms and detail content never stretch wider than this on tablets. */
export const maxContentWidth = 560;
