import React, { createContext, useContext, useMemo } from 'react';
import { getTheme, type Theme, type ThemeMode } from './themes';

const ThemeContext = createContext<Theme | null>(null);

type Props = { mode: ThemeMode; children: React.ReactNode };

export function ThemeProvider({ mode, children }: Props) {
  const theme = useMemo(() => getTheme(mode), [mode]);
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): Theme {
  const theme = useContext(ThemeContext);
  if (!theme) {
    throw new Error('useTheme must be used inside <ThemeProvider>');
  }
  return theme;
}

/**
 * Builds a StyleSheet from the current theme and rebuilds it only when the
 * theme changes. Keep the factory outside the component so its identity is
 * stable.
 */
export function useThemedStyles<T>(factory: (theme: Theme) => T): T {
  const theme = useTheme();
  return useMemo(() => factory(theme), [factory, theme]);
}
