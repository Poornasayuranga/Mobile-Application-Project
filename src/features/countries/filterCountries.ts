import type { CountrySummary } from './types';

export const REGIONS = [
  'All',
  'Africa',
  'Americas',
  'Asia',
  'Europe',
  'Oceania',
] as const;
export type RegionFilter = (typeof REGIONS)[number];

export const POPULOUS_THRESHOLD = 50_000_000;

/** On/off chips. Each one narrows the list further (they combine with AND). */
export type ToggleFilters = {
  independent: boolean;
  landlocked: boolean;
  populous: boolean;
};

export type CountryFilters = ToggleFilters & {
  query: string;
  region: RegionFilter;
};

export const TOGGLE_LABELS: Record<keyof ToggleFilters, string> = {
  independent: 'Independent',
  landlocked: 'Landlocked',
  populous: 'Population > 50M',
};

export const DEFAULT_FILTERS: CountryFilters = {
  query: '',
  region: 'All',
  independent: false,
  landlocked: false,
  populous: false,
};

/** Unicode combining accents (U+0300 to U+036F), left over after NFD. */
const COMBINING_MARKS = new RegExp('[\\u0300-\\u036f]', 'g');

/** Lower-case and strip accents so "cote" finds "Côte d'Ivoire". */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(COMBINING_MARKS, '')
    .toLowerCase()
    .trim();
}

function matchesQuery(country: CountrySummary, query: string): boolean {
  if (!query) {
    return true;
  }
  return [
    country.name,
    country.officialName,
    country.capital ?? '',
    country.code,
  ]
    .map(normalize)
    .some(field => field.includes(query));
}

/**
 * Pure function: the same input always gives the same output and nothing is
 * mutated, which makes it easy to memoise and to unit test.
 */
export function filterCountries(
  countries: readonly CountrySummary[],
  filters: CountryFilters,
): CountrySummary[] {
  const query = normalize(filters.query);
  return countries.filter(
    country =>
      matchesQuery(country, query) &&
      (filters.region === 'All' || country.region === filters.region) &&
      (!filters.independent || country.independent) &&
      (!filters.landlocked || country.landlocked) &&
      (!filters.populous || country.population > POPULOUS_THRESHOLD),
  );
}

export function activeToggleLabels(filters: ToggleFilters): string[] {
  return (Object.keys(TOGGLE_LABELS) as (keyof ToggleFilters)[])
    .filter(key => filters[key])
    .map(key => TOGGLE_LABELS[key]);
}

export function hasActiveFilters(filters: CountryFilters): boolean {
  return (
    filters.query.trim() !== '' ||
    filters.region !== 'All' ||
    activeToggleLabels(filters).length > 0
  );
}

/** e.g. `No countries match “xyz” in Europe.` */
export function describeNoResults(filters: CountryFilters): string {
  const query = filters.query.trim();
  const toggles = activeToggleLabels(filters);
  let message = query ? `No countries match “${query}”` : 'No countries found';
  if (filters.region !== 'All') {
    message += ` in ${filters.region}`;
  }
  if (toggles.length > 0) {
    message += ` with ${toggles.join(', ')}`;
  }
  return `${message}.`;
}
