import { useCallback, useMemo, useState } from 'react';
import { useDebounce } from '@/shared/hooks/useDebounce';
import {
  DEFAULT_FILTERS,
  filterCountries,
  hasActiveFilters,
  type CountryFilters,
  type RegionFilter,
  type ToggleFilters,
} from '../filterCountries';
import type { CountrySummary } from '../types';

export const SEARCH_DEBOUNCE_MS = 400;

/**
 * Search + chip state for the Home list.
 *
 * `searchText` updates on every keystroke so the input stays responsive, but
 * only the debounced copy goes into the filter. Chips apply instantly because
 * a tap is a single deliberate action.
 */
export function useCountrySearch(countries: readonly CountrySummary[]) {
  const [searchText, setSearchText] = useState('');
  const [region, setRegion] = useState<RegionFilter>(DEFAULT_FILTERS.region);
  const [toggles, setToggles] = useState<ToggleFilters>({
    independent: DEFAULT_FILTERS.independent,
    landlocked: DEFAULT_FILTERS.landlocked,
    populous: DEFAULT_FILTERS.populous,
  });

  const debouncedQuery = useDebounce(searchText, SEARCH_DEBOUNCE_MS);

  const filters: CountryFilters = useMemo(
    () => ({ query: debouncedQuery, region, ...toggles }),
    [debouncedQuery, region, toggles],
  );

  const results = useMemo(
    () => filterCountries(countries, filters),
    [countries, filters],
  );

  const toggle = useCallback(
    (key: keyof ToggleFilters) =>
      setToggles(current => ({ ...current, [key]: !current[key] })),
    [],
  );

  const clearAll = useCallback(() => {
    setSearchText('');
    setRegion(DEFAULT_FILTERS.region);
    setToggles({ independent: false, landlocked: false, populous: false });
  }, []);

  return {
    searchText,
    setSearchText,
    region,
    setRegion,
    toggles,
    toggle,
    clearAll,
    filters,
    results,
    isFiltering: hasActiveFilters(filters),
    /** The user typed something the filter has not applied yet. */
    isPending: searchText !== debouncedQuery,
  };
}
