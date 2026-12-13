import { act, renderHook } from '@testing-library/react-native';
import { useDebounce } from '../useDebounce';

describe('useDebounce', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('returns the initial value straight away', async () => {
    const { result } = await renderHook(() => useDebounce('fr', 400));
    expect(result.current).toBe('fr');
  });

  it('only updates after the value has been stable for the delay', async () => {
    const { result, rerender } = await renderHook(
      ({ value }: { value: string }) => useDebounce(value, 400),
      { initialProps: { value: '' } },
    );

    await rerender({ value: 'f' });
    await act(async () => {
      jest.advanceTimersByTime(399);
    });
    expect(result.current).toBe('');

    await act(async () => {
      jest.advanceTimersByTime(1);
    });
    expect(result.current).toBe('f');
  });

  it('restarts the timer on every keystroke (fast typing = one update)', async () => {
    const { result, rerender } = await renderHook(
      ({ value }: { value: string }) => useDebounce(value, 400),
      { initialProps: { value: '' } },
    );

    for (const text of ['f', 'fr', 'fra', 'fran']) {
      await rerender({ value: text });
      await act(async () => {
        jest.advanceTimersByTime(300); // typing faster than the delay
      });
      expect(result.current).toBe('');
    }

    await act(async () => {
      jest.advanceTimersByTime(400);
    });
    expect(result.current).toBe('fran');
  });
});
