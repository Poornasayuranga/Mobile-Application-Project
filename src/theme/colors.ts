export type ColorPalette = {
  primary: string;
  primaryMuted: string;
  onPrimary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  danger: string;
  dangerMuted: string;
  success: string;
  favourite: string;
  overlay: string;
};

export const lightColors: ColorPalette = {
  primary: '#0F766E',
  primaryMuted: '#CCFBF1',
  onPrimary: '#FFFFFF',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F5F9',
  text: '#0F172A',
  textMuted: '#64748B',
  border: '#E2E8F0',
  danger: '#DC2626',
  dangerMuted: '#FEE2E2',
  success: '#16A34A',
  favourite: '#E11D48',
  overlay: 'rgba(15, 23, 42, 0.4)',
};

export const darkColors: ColorPalette = {
  primary: '#2DD4BF',
  primaryMuted: '#134E4A',
  onPrimary: '#042F2E',
  background: '#0B1120',
  surface: '#111827',
  surfaceAlt: '#1F2937',
  text: '#F1F5F9',
  textMuted: '#94A3B8',
  border: '#334155',
  danger: '#F87171',
  dangerMuted: '#450A0A',
  success: '#4ADE80',
  favourite: '#FB7185',
  overlay: 'rgba(0, 0, 0, 0.6)',
};
