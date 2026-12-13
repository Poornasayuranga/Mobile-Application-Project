import { readJson, writeJson } from '@/shared/storage/appStorage';
import type { ThemeMode } from '@/theme';

export const THEME_STORAGE_KEY = 'theme.v1';

/** Returns null when the user has never chosen a theme. */
export async function loadThemeMode(): Promise<ThemeMode | null> {
  try {
    const stored = await readJson<unknown>(THEME_STORAGE_KEY);
    return stored === 'dark' || stored === 'light' ? stored : null;
  } catch {
    return null;
  }
}

export async function saveThemeMode(mode: ThemeMode): Promise<void> {
  await writeJson(THEME_STORAGE_KEY, mode);
}
