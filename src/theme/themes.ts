import { darkColors, lightColors, type ColorPalette } from './colors';
import { maxContentWidth, radii, spacing, touchTarget } from './spacing';
import { typography } from './typography';

export type ThemeMode = 'light' | 'dark';

export type Theme = {
  mode: ThemeMode;
  colors: ColorPalette;
  spacing: typeof spacing;
  radii: typeof radii;
  typography: typeof typography;
  touchTarget: number;
  maxContentWidth: number;
};

const base = { spacing, radii, typography, touchTarget, maxContentWidth };

export const lightTheme: Theme = {
  mode: 'light',
  colors: lightColors,
  ...base,
};
export const darkTheme: Theme = { mode: 'dark', colors: darkColors, ...base };

export const getTheme = (mode: ThemeMode): Theme =>
  mode === 'dark' ? darkTheme : lightTheme;
