import React, { useMemo } from 'react';
import { StatusBar } from 'react-native';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  type Theme as NavigationTheme,
} from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { selectThemeMode } from '@/features/settings/themeSlice';
import { RootNavigator } from '@/navigation/RootNavigator';
import { ThemeProvider, getTheme } from '@/theme';
import { useAppSelector } from './hooks';
import { store } from './store';

function ThemedApp() {
  // The user's light/dark choice lives in Redux and is persisted.
  const mode = useAppSelector(selectThemeMode);
  // React Navigation has its own theme object; build it from our tokens so
  // headers, tab bars and screen backgrounds match the rest of the app.
  const navigationTheme = useMemo<NavigationTheme>(() => {
    const { colors } = getTheme(mode);
    const base = mode === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
        notification: colors.favourite,
      },
    };
  }, [mode]);

  return (
    <ThemeProvider mode={mode}>
      <StatusBar
        barStyle={mode === 'dark' ? 'light-content' : 'dark-content'}
      />
      <NavigationContainer theme={navigationTheme}>
        <RootNavigator />
      </NavigationContainer>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <ThemedApp />
      </SafeAreaProvider>
    </Provider>
  );
}
