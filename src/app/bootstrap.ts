import { restoreSession } from '@/features/auth/authThunks';
import { favouritesHydrated } from '@/features/favourites/favouritesSlice';
import { loadFavourites } from '@/features/favourites/persistence';
import { loadThemeMode } from '@/features/settings/persistence';
import { themeHydrated } from '@/features/settings/themeSlice';
import { createAppAsyncThunk } from './createAppAsyncThunk';

/**
 * Runs once when the app starts. Persisted data is loaded first, then the
 * session is restored. The splash screen stays up until restoreSession
 * settles, so no screen ever renders with empty favourites.
 */
export const bootstrapApp = createAppAsyncThunk(
  'app/bootstrap',
  async (_: void, { dispatch }) => {
    const [favourites, themeMode] = await Promise.all([
      loadFavourites(),
      loadThemeMode(),
    ]);
    dispatch(favouritesHydrated(favourites));
    if (themeMode) {
      dispatch(themeHydrated(themeMode));
    }
    await dispatch(restoreSession());
  },
);
