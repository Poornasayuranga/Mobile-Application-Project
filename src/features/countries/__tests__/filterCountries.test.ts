import {
  DEFAULT_FILTERS,
  describeNoResults,
  filterCountries,
  hasActiveFilters,
  type CountryFilters,
} from '../filterCountries';
import type { CountrySummary } from '../types';

const country = (
  overrides: Partial<CountrySummary> & Pick<CountrySummary, 'code' | 'name'>,
): CountrySummary => ({
  officialName: overrides.name,
  flagUrl: '',
  region: 'Europe',
  subregion: '',
  capital: null,
  population: 1_000_000,
  independent: true,
  landlocked: false,
  ...overrides,
});

const countries: CountrySummary[] = [
  country({
    code: 'LKA',
    name: 'Sri Lanka',
    officialName: 'Democratic Socialist Republic of Sri Lanka',
    region: 'Asia',
    capital: 'Sri Jayawardenepura Kotte',
    population: 21_900_000,
  }),
  country({
    code: 'NPL',
    name: 'Nepal',
    region: 'Asia',
    capital: 'Kathmandu',
    population: 30_000_000,
    landlocked: true,
  }),
  country({
    code: 'IND',
    name: 'India',
    region: 'Asia',
    capital: 'New Delhi',
    population: 1_400_000_000,
  }),
  country({
    code: 'CHE',
    name: 'Switzerland',
    region: 'Europe',
    capital: 'Bern',
    landlocked: true,
  }),
  country({
    code: 'CIV',
    name: 'Ivory Coast',
    officialName: "Republic of Côte d'Ivoire",
    region: 'Africa',
    capital: 'Yamoussoukro',
  }),
  country({
    code: 'GRL',
    name: 'Greenland',
    region: 'Americas',
    capital: 'Nuuk',
    independent: false,
  }),
];

const run = (filters: Partial<CountryFilters>) =>
  filterCountries(countries, { ...DEFAULT_FILTERS, ...filters }).map(
    c => c.code,
  );

describe('filterCountries', () => {
  it('returns everything when no filters are set', () => {
    expect(run({})).toHaveLength(countries.length);
  });

  it('matches the query case-insensitively against the name', () => {
    expect(run({ query: 'NePaL' })).toEqual(['NPL']);
  });

  it('matches capitals, codes and official names too', () => {
    expect(run({ query: 'kathmandu' })).toEqual(['NPL']);
    expect(run({ query: 'che' })).toEqual(['CHE']);
    expect(run({ query: 'socialist' })).toEqual(['LKA']);
  });

  it('ignores accents and surrounding spaces', () => {
    expect(run({ query: '  cote d  ' })).toEqual(['CIV']);
  });

  it('filters by the selected region chip', () => {
    expect(run({ region: 'Asia' })).toEqual(['LKA', 'NPL', 'IND']);
  });

  it('applies toggle chips', () => {
    expect(run({ landlocked: true })).toEqual(['NPL', 'CHE']);
    expect(run({ independent: true })).not.toContain('GRL');
    expect(run({ populous: true })).toEqual(['IND']);
  });

  it('combines search, region and toggles with AND', () => {
    expect(run({ region: 'Asia', landlocked: true })).toEqual(['NPL']);
    expect(run({ query: 'n', region: 'Europe', landlocked: true })).toEqual([
      'CHE',
    ]);
  });

  it('returns an empty array when nothing matches', () => {
    expect(run({ query: 'xyz', region: 'Europe' })).toEqual([]);
  });

  it('does not mutate the input list', () => {
    const copy = [...countries];
    filterCountries(countries, { ...DEFAULT_FILTERS, region: 'Asia' });
    expect(countries).toEqual(copy);
  });
});

describe('describeNoResults', () => {
  it('mentions the query and region', () => {
    expect(
      describeNoResults({ ...DEFAULT_FILTERS, query: 'xyz', region: 'Europe' }),
    ).toBe('No countries match “xyz” in Europe.');
  });

  it('lists active toggles when there is no query', () => {
    expect(
      describeNoResults({
        ...DEFAULT_FILTERS,
        region: 'Oceania',
        landlocked: true,
        populous: true,
      }),
    ).toBe('No countries found in Oceania with Landlocked, Population > 50M.');
  });
});

describe('hasActiveFilters', () => {
  it('is false for the defaults and whitespace-only queries', () => {
    expect(hasActiveFilters(DEFAULT_FILTERS)).toBe(false);
    expect(hasActiveFilters({ ...DEFAULT_FILTERS, query: '   ' })).toBe(false);
  });

  it('is true when any chip or query is set', () => {
    expect(hasActiveFilters({ ...DEFAULT_FILTERS, region: 'Asia' })).toBe(true);
    expect(hasActiveFilters({ ...DEFAULT_FILTERS, populous: true })).toBe(true);
  });
});
