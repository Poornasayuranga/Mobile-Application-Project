import type { TextStyle } from 'react-native';

export const fontSizes = {
  xs: 12,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  display: 30,
} as const;

type Variant = Pick<
  TextStyle,
  'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing'
>;

export const typography = {
  display: { fontSize: fontSizes.display, fontWeight: '800', lineHeight: 36 },
  title: { fontSize: fontSizes.xxl, fontWeight: '700', lineHeight: 30 },
  heading: { fontSize: fontSizes.lg, fontWeight: '600', lineHeight: 24 },
  body: { fontSize: fontSizes.md, fontWeight: '400', lineHeight: 22 },
  bodyStrong: { fontSize: fontSizes.md, fontWeight: '600', lineHeight: 22 },
  label: { fontSize: fontSizes.sm, fontWeight: '600', lineHeight: 18 },
  caption: { fontSize: fontSizes.xs, fontWeight: '400', lineHeight: 16 },
} satisfies Record<string, Variant>;

export type TypographyVariant = keyof typeof typography;
