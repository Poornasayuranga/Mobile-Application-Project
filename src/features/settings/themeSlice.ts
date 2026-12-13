import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { Appearance } from 'react-native';
import type { ThemeMode } from '@/theme';

export type ThemeState = { mode: ThemeMode };

/** Before the user picks, follow the phone's own light/dark setting. */
export const getSystemThemeMode = (): ThemeMode =>
  Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';

const themeSlice = createSlice({
  name: 'theme',
  initialState: (): ThemeState => ({ mode: getSystemThemeMode() }),
  reducers: {
    themeModeChanged(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
    },
    darkModeToggled(state) {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
    },
    /** The user's saved choice, loaded on start-up. */
    themeHydrated(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
    },
  },
  selectors: {
    selectThemeMode: state => state.mode,
    selectIsDarkMode: state => state.mode === 'dark',
  },
});

export const { themeModeChanged, darkModeToggled, themeHydrated } =
  themeSlice.actions;
export const { selectThemeMode, selectIsDarkMode } = themeSlice.selectors;
export default themeSlice;
