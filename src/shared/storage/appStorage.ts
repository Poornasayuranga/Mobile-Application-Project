import { createAsyncStorage } from '@react-native-async-storage/async-storage';

/**
 * Non-secret app data (favourites, preferences). Secrets such as auth
 * tokens must never go here; they live in the Keychain (see tokenStorage).
 */
export const appStorage = createAsyncStorage('passport');

export async function readJson<T>(key: string): Promise<T | null> {
  const raw = await appStorage.getItem(key);
  if (raw === null) {
    return null;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function writeJson(key: string, value: unknown): Promise<void> {
  await appStorage.setItem(key, JSON.stringify(value));
}
