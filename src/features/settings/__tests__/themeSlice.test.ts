import { bootstrapApp } from '@/app/bootstrap';
import { setupStore } from '@/app/store';
import { appStorage } from '@/shared/storage/appStorage';
import { loadThemeMode } from '../persistence';
import themeSlice, {
  darkModeToggled,
  selectThemeMode,
  themeModeChanged,
} from '../themeSlice';

const flush = () => new Promise<void>(resolve => setImmediate(resolve));

describe('themeSlice', () => {
  beforeEach(async () => {
    await appStorage.clear();
  });

  it('toggles between light and dark', () => {
    let state = themeSlice.reducer({ mode: 'light' }, darkModeToggled());
    expect(state.mode).toBe('dark');
    state = themeSlice.reducer(state, darkModeToggled());
    expect(state.mode).toBe('light');
  });

  it('remembers the choice after a restart', async () => {
    const firstRun = setupStore();
    firstRun.dispatch(themeModeChanged('dark'));
    await flush();
    expect(await loadThemeMode()).toBe('dark');

    const secondRun = setupStore();
    await secondRun.dispatch(bootstrapApp());
    expect(selectThemeMode(secondRun.getState())).toBe('dark');
  });
});
