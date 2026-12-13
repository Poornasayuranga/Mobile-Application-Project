// ---- Domain types: what the UI works with -----------------------------------

/** One row of the Home list. Small on purpose: we load ~250 of these. */
export type CountrySummary = {
  /** ISO 3166-1 alpha-3 code, e.g. "LKA". Used as the id everywhere. */
  code: string;
  name: string;
  officialName: string;
  flagUrl: string;
  region: string;
  subregion: string;
  capital: string | null;
  population: number;
  independent: boolean;
  landlocked: boolean;
};

export type Currency = { code: string; name: string; symbol?: string };

export type CountryDetails = CountrySummary & {
  flagLargeUrl: string;
  flagDescription: string | null;
  description: string | null;
  areaKm2: number | null;
  languages: string[];
  currencies: Currency[];
  timezones: string[];
  /** Alpha-3 codes of neighbouring countries. */
  borders: string[];
  mapsUrl: string | null;
};

// ---- REST Countries v5 response shapes (only the fields we read) -----------

export type CountryDto = {
  names?: { common?: string; official?: string };
  codes?: { alpha_2?: string; alpha_3?: string };
  flag?: { url_png?: string; description?: string };
  region?: string;
  subregion?: string;
  capitals?: { name?: string; attributes?: { primary?: boolean } }[];
  population?: number;
  classification?: { sovereign?: boolean };
  landlocked?: boolean;
  area?: { kilometers?: number };
  languages?: { name?: string }[];
  currencies?:
    | { code?: string; name?: string; symbol?: string }[]
    | Record<string, { name?: string; symbol?: string }>;
  timezones?: string[];
  borders?: string[];
  links?: { google_maps?: string; open_street_maps?: string };
  descriptions?: { short?: string; long?: string };
};

export type CountryListResponse = {
  data: {
    objects: CountryDto[];
    meta?: { total?: number; more?: boolean };
  };
};
