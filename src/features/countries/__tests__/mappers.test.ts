import { toCountryDetails, toCountryList } from '../mappers';
import type { CountryDto } from '../types';

// Trimmed from a real REST Countries v5 response.
const canada: CountryDto = {
  names: { common: 'Canada', official: 'Canada' },
  codes: { alpha_2: 'CA', alpha_3: 'CAN' },
  flag: {
    url_png: 'https://flags.restcountries.com/v5/w640/ca.png',
    description: 'A red maple leaf on a white square.',
  },
  region: 'Americas',
  subregion: 'North America',
  capitals: [{ name: 'Ottawa', attributes: { primary: true } }],
  population: 41798407,
  classification: { sovereign: true },
  landlocked: false,
  area: { kilometers: 9984670 },
  languages: [{ name: 'English' }, { name: 'French' }],
  currencies: [{ code: 'CAD', name: 'Canadian dollar', symbol: '$' }],
  timezones: ['UTC-05:00'],
  borders: ['USA'],
  links: { google_maps: 'https://goo.gl/maps/jmEVLugreeqiZXxbA' },
};

describe('toCountryList', () => {
  it('maps API records into list items with a small flag URL', () => {
    const [item] = toCountryList([canada]);
    expect(item).toEqual({
      code: 'CAN',
      name: 'Canada',
      officialName: 'Canada',
      flagUrl: 'https://flags.restcountries.com/v5/w320/ca.png',
      region: 'Americas',
      subregion: 'North America',
      capital: 'Ottawa',
      population: 41798407,
      independent: true,
      landlocked: false,
    });
  });

  it('drops records without a code, removes duplicates and sorts by name', () => {
    const austria: CountryDto = {
      names: { common: 'Austria' },
      codes: { alpha_3: 'AUT' },
    };
    const broken: CountryDto = { names: { common: 'Nowhere' } };
    const list = toCountryList([canada, broken, austria, canada]);
    expect(list.map(c => c.code)).toEqual(['AUT', 'CAN']);
  });
});

describe('toCountryDetails', () => {
  it('maps the detail fields', () => {
    const details = toCountryDetails(canada);
    expect(details).toMatchObject({
      code: 'CAN',
      areaKm2: 9984670,
      languages: ['English', 'French'],
      currencies: [{ code: 'CAD', name: 'Canadian dollar', symbol: '$' }],
      borders: ['USA'],
      mapsUrl: 'https://goo.gl/maps/jmEVLugreeqiZXxbA',
    });
  });

  it('also accepts currencies as an object keyed by code', () => {
    const details = toCountryDetails({
      ...canada,
      currencies: { CAD: { name: 'Canadian dollar', symbol: '$' } },
    });
    expect(details?.currencies).toEqual([
      { code: 'CAD', name: 'Canadian dollar', symbol: '$' },
    ]);
  });
});
