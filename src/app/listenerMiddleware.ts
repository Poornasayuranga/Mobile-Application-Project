import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import {
  favouriteAdded,
  favouriteRemoved,
  favouriteToggled,
  selectFavourites,
} from '@/features/favourites/favouritesSlice';
import { saveFavourites } from '@/features/favourites/persistence';
import { saveThemeMode } from '@/features/settings/persistence';
import {
  darkModeToggled,
  selectThemeMode,
  themeModeChanged,
} from '@/features/settings/themeSlice';
import type { AppDispatch, RootState } from './store';

/**
 * Side effects that react to actions. Reducers must stay pure, so writing
 * to storage happens here instead.
 */
export const listenerMiddleware = createListenerMiddleware();

export const startAppListening = listenerMiddleware.startListening.withTypes<
  RootState,
  AppDispatch
>();

// Save favourites to AsyncStorage whenever the user changes them.
startAppListening({
  matcher: isAnyOf(favouriteAdded, favouriteRemoved, favouriteToggled),
  effect: async (_action, api) => {
    try {
      await saveFavourites(selectFavourites(api.getState()));
    } catch (error) {
      console.warn('Could not save favourites', error);
    }
  },
});

// Remember the light/dark choice across restarts.
startAppListening({
  matcher: isAnyOf(themeModeChanged, darkModeToggled),
  effect: async (_action, api) => {
    try {
      await saveThemeMode(selectThemeMode(api.getState()));
    } catch (error) {
      console.warn('Could not save theme', error);
    }
  },
});
