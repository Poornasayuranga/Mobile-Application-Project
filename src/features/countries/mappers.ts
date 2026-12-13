import type {
  CountryDetails,
  CountryDto,
  CountrySummary,
  Currency,
} from './types';

const FLAG_CDN = 'https://flags.restcountries.com/v5/w320';

/** Picks the primary capital (some countries have several). */
function primaryCapital(dto: CountryDto): string | null {
  const capitals = dto.capitals ?? [];
  const primary = capitals.find(c => c.attributes?.primary) ?? capitals[0];
  return primary?.name ?? null;
}

function smallFlagUrl(dto: CountryDto): string {
  const alpha2 = dto.codes?.alpha_2?.toLowerCase();
  return alpha2 ? `${FLAG_CDN}/${alpha2}.png` : dto.flag?.url_png ?? '';
}

/** Returns null for records we can't use (no code or no name). */
export function toCountrySummary(dto: CountryDto): CountrySummary | null {
  const code = dto.codes?.alpha_3;
  const name = dto.names?.common;
  if (!code || !name) {
    return null;
  }
  return {
    code,
    name,
    officialName: dto.names?.official ?? name,
    flagUrl: smallFlagUrl(dto),
    region: dto.region || 'Other',
    subregion: dto.subregion ?? '',
    capital: primaryCapital(dto),
    population: dto.population ?? 0,
    independent: dto.classification?.sovereign ?? false,
    landlocked: dto.landlocked ?? false,
  };
}

/** The API documents currencies as an object but returns an array: accept both. */
function toCurrencies(raw: CountryDto['currencies']): Currency[] {
  if (!raw) {
    return [];
  }
  if (Array.isArray(raw)) {
    return raw
      .filter(c => c.code || c.name)
      .map(c => ({
        code: c.code ?? '',
        name: c.name ?? c.code ?? '',
        symbol: c.symbol,
      }));
  }
  return Object.entries(raw).map(([code, c]) => ({
    code,
    name: c.name ?? code,
    symbol: c.symbol,
  }));
}

export function toCountryDetails(dto: CountryDto): CountryDetails | null {
  const summary = toCountrySummary(dto);
  if (!summary) {
    return null;
  }
  return {
    ...summary,
    flagLargeUrl: dto.flag?.url_png ?? summary.flagUrl,
    flagDescription: dto.flag?.description ?? null,
    description: dto.descriptions?.short ?? null,
    areaKm2: dto.area?.kilometers ?? null,
    languages: (dto.languages ?? [])
      .map(l => l.name)
      .filter((n): n is string => Boolean(n)),
    currencies: toCurrencies(dto.currencies),
    timezones: dto.timezones ?? [],
    borders: dto.borders ?? [],
    mapsUrl: dto.links?.google_maps ?? dto.links?.open_street_maps ?? null,
  };
}

/** Maps, drops unusable rows, removes duplicates by code and sorts by name. */
export function toCountryList(dtos: CountryDto[]): CountrySummary[] {
  const byCode = new Map<string, CountrySummary>();
  for (const dto of dtos) {
    const country = toCountrySummary(dto);
    if (country && !byCode.has(country.code)) {
      byCode.set(country.code, country);
    }
  }
  return [...byCode.values()].sort((a, b) => a.name.localeCompare(b.name));
}
