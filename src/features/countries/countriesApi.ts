import {
  createApi,
  fetchBaseQuery,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { REST_COUNTRIES_API_KEY } from '@/config/apiKeys';
import { toCountryDetails, toCountryList } from './mappers';
import type {
  CountryDetails,
  CountryDto,
  CountryListResponse,
  CountrySummary,
} from './types';

export const REST_COUNTRIES_BASE_URL =
  'https://api.restcountries.com/countries/v5';

/** The free plan allows at most 100 records per request. */
const PAGE_SIZE = 100;
/** ~250 countries exist; this stops a runaway loop if `more` misbehaves. */
const MAX_PAGES = 5;

/**
 * Only ask for what the list needs. The full record is ~10 KB per country
 * (translations, leaders, flag colours...) and we load all of them.
 */
const LIST_FIELDS = [
  'names.common',
  'names.official',
  'codes.alpha_2',
  'codes.alpha_3',
  'flag.url_png',
  'region',
  'subregion',
  'capitals',
  'population',
  'classification.sovereign',
  'landlocked',
].join(',');

const missingKeyError: FetchBaseQueryError = {
  status: 'CUSTOM_ERROR',
  error:
    'No REST Countries API key configured. Add one to src/config/apiKeys.ts (see README).',
};

export const countriesApi = createApi({
  reducerPath: 'countriesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: REST_COUNTRIES_BASE_URL,
    timeout: 20000,
    prepareHeaders: headers => {
      headers.set('Authorization', `Bearer ${REST_COUNTRIES_API_KEY}`);
      return headers;
    },
  }),
  // Country data barely changes, and the free plan has a monthly quota, so
  // keep cached results for an hour after the last screen stops using them.
  keepUnusedDataFor: 60 * 60,
  endpoints: builder => ({
    /** Loads every country by walking the API's pages (100 per page). */
    getAllCountries: builder.query<CountrySummary[], void>({
      async queryFn(_arg, _api, _extra, baseQuery) {
        if (!REST_COUNTRIES_API_KEY) {
          return { error: missingKeyError };
        }
        const dtos: CountryDto[] = [];
        for (let page = 0; page < MAX_PAGES; page++) {
          const result = await baseQuery({
            url: '',
            params: {
              limit: PAGE_SIZE,
              offset: page * PAGE_SIZE,
              response_fields: LIST_FIELDS,
            },
          });
          if (result.error) {
            return { error: result.error };
          }
          const { objects, meta } = (result.data as CountryListResponse).data;
          dtos.push(...objects);
          if (!meta?.more || objects.length === 0) {
            break;
          }
        }
        return { data: toCountryList(dtos) };
      },
    }),

    getCountryByCode: builder.query<CountryDetails, string>({
      async queryFn(code, _api, _extra, baseQuery) {
        if (!REST_COUNTRIES_API_KEY) {
          return { error: missingKeyError };
        }
        const result = await baseQuery(
          `/codes.alpha_3/${encodeURIComponent(code.toUpperCase())}`,
        );
        if (result.error) {
          return { error: result.error };
        }
        const [dto] = (result.data as CountryListResponse).data.objects;
        const details = dto ? toCountryDetails(dto) : null;
        if (!details) {
          return {
            error: {
              status: 404,
              data: { message: `No country found with code ${code}.` },
            },
          };
        }
        return { data: details };
      },
    }),
  }),
});

export const { useGetAllCountriesQuery, useGetCountryByCodeQuery } =
  countriesApi;
