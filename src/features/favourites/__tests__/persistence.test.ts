import { bootstrapApp } from '@/app/bootstrap';
import { setupStore } from '@/app/store';
import { appStorage } from '@/shared/storage/appStorage';
import {
  favouriteToggled,
  selectFavourites,
  type FavouriteCountry,
} from '../favouritesSlice';
import { FAVOURITES_STORAGE_KEY, loadFavourites } from '../persistence';

const nepal: FavouriteCountry = {
  code: 'NPL',
  name: 'Nepal',
  flagUrl: 'https://flags.example/np.png',
  region: 'Asia',
  capital: 'Kathmandu',
};

/** Lets the async listener finish writing. */
const flush = () => new Promise<void>(resolve => setImmediate(resolve));

describe('favourites persistence', () => {
  beforeEach(async () => {
    await appStorage.clear();
  });

  it('survives an app restart', async () => {
    // First "launch": the user saves a country.
    const firstRun = setupStore();
    firstRun.dispatch(favouriteToggled(nepal));
    await flush();
    expect(await loadFavourites()).toEqual([nepal]);

    // Second "launch": a brand-new store is hydrated from storage.
    const secondRun = setupStore();
    expect(selectFavourites(secondRun.getState())).toEqual([]);
    await secondRun.dispatch(bootstrapApp());
    expect(selectFavourites(secondRun.getState())).toEqual([nepal]);
  });

  it('ignores corrupt or wrongly shaped stored data', async () => {
    await appStorage.setItem(FAVOURITES_STORAGE_KEY, '{not json');
    expect(await loadFavourites()).toEqual([]);

    await appStorage.setItem(
      FAVOURITES_STORAGE_KEY,
      JSON.stringify([nepal, { code: 42 }]),
    );
    expect(await loadFavourites()).toEqual([nepal]);
  });
});
