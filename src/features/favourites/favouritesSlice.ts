import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CountrySummary } from '@/features/countries/types';

/**
 * Just enough to draw a row in the Favourites tab without a network call.
 * Full details are always loaded fresh on the Details screen.
 */
export type FavouriteCountry = {
  code: string;
  name: string;
  flagUrl: string;
  region: string;
  capital: string | null;
};

export type FavouritesState = {
  /** Newest first. Codes are unique. */
  items: FavouriteCountry[];
};

export const initialFavouritesState: FavouritesState = { items: [] };

export const toFavourite = ({
  code,
  name,
  flagUrl,
  region,
  capital,
}: Pick<
  CountrySummary,
  'code' | 'name' | 'flagUrl' | 'region' | 'capital'
>): FavouriteCountry => ({ code, name, flagUrl, region, capital });

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: initialFavouritesState,
  reducers: {
    favouriteAdded(state, action: PayloadAction<FavouriteCountry>) {
      if (!state.items.some(item => item.code === action.payload.code)) {
        state.items.unshift(action.payload);
      }
    },
    favouriteRemoved(state, action: PayloadAction<string>) {
      state.items = state.items.filter(item => item.code !== action.payload);
    },
    favouriteToggled(state, action: PayloadAction<FavouriteCountry>) {
      const index = state.items.findIndex(
        item => item.code === action.payload.code,
      );
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.unshift(action.payload);
      }
    },
    /** Loaded from storage on start-up. Drops duplicates defensively. */
    favouritesHydrated(state, action: PayloadAction<FavouriteCountry[]>) {
      const seen = new Set<string>();
      state.items = action.payload.filter(item => {
        if (seen.has(item.code)) {
          return false;
        }
        seen.add(item.code);
        return true;
      });
    },
  },
  selectors: {
    selectFavourites: state => state.items,
    selectFavouriteCount: state => state.items.length,
    selectIsFavourite: (state, code: string) =>
      state.items.some(item => item.code === code),
  },
});

export const {
  favouriteAdded,
  favouriteRemoved,
  favouriteToggled,
  favouritesHydrated,
} = favouritesSlice.actions;
export const { selectFavourites, selectFavouriteCount, selectIsFavourite } =
  favouritesSlice.selectors;
export default favouritesSlice;
