import { readJson, writeJson } from '@/shared/storage/appStorage';
import type { FavouriteCountry } from './favouritesSlice';

/** Versioned so a future change to the stored shape can be migrated. */
export const FAVOURITES_STORAGE_KEY = 'favourites.v1';

function isFavouriteCountry(value: unknown): value is FavouriteCountry {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const v = value as Record<string, unknown>;
  return (
    typeof v.code === 'string' &&
    typeof v.name === 'string' &&
    typeof v.flagUrl === 'string' &&
    typeof v.region === 'string'
  );
}

export async function loadFavourites(): Promise<FavouriteCountry[]> {
  try {
    const stored = await readJson<unknown>(FAVOURITES_STORAGE_KEY);
    return Array.isArray(stored) ? stored.filter(isFavouriteCountry) : [];
  } catch {
    return [];
  }
}

export async function saveFavourites(
  items: readonly FavouriteCountry[],
): Promise<void> {
  await writeJson(FAVOURITES_STORAGE_KEY, items);
}
