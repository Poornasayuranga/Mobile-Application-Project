import React, { useLayoutEffect, useMemo } from 'react';
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { FavouriteButton } from '@/features/favourites/components/FavouriteButton';
import { toFavourite } from '@/features/favourites/favouritesSlice';
import type { DetailsScreenProps } from '@/navigation/types';
import { getErrorMessage } from '@/shared/api/errors';
import {
  AppText,
  Button,
  ErrorView,
  Icon,
  LoadingView,
  type IconName,
} from '@/shared/components';
import { formatNumber } from '@/shared/utils/format';
import { useTheme, useThemedStyles, type Theme } from '@/theme';
import { countriesApi, useGetCountryByCodeQuery } from '../countriesApi';
import type { Currency } from '../types';

/** "Sri Lankan rupee (LKR, Rs)" */
function formatCurrency({ name, code, symbol }: Currency): string {
  const extra = [code, symbol].filter(Boolean).join(', ');
  return extra ? `${name} (${extra})` : name;
}

function Fact({
  icon,
  label,
  value,
}: {
  icon: IconName;
  label: string;
  value: string;
}) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  return (
    <View
      style={styles.fact}
      accessible
      accessibilityLabel={`${label}: ${value}`}
    >
      <Icon name={icon} size={18} color={colors.primary} />
      <AppText variant="caption" color="textMuted">
        {label}
      </AppText>
      <AppText variant="bodyStrong">{value}</AppText>
    </View>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.section}>
      <AppText variant="heading" accessibilityRole="header">
        {title}
      </AppText>
      {children}
    </View>
  );
}

function Tag({ label }: { label: string }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.tag}>
      <AppText variant="label">{label}</AppText>
    </View>
  );
}

export function DetailsScreen({ route, navigation }: DetailsScreenProps) {
  const { code } = route.params;
  const styles = useThemedStyles(createStyles);
  const { colors } = useTheme();
  // The screen fetches its own data from the code it was given.
  const {
    data: country,
    error,
    isLoading,
    isFetching,
    refetch,
  } = useGetCountryByCodeQuery(code);

  // Border countries only come as codes. If the full list is already cached
  // (it is when we came from Home), show names; this never triggers a fetch.
  const { data: allCountries } =
    countriesApi.endpoints.getAllCountries.useQueryState();
  const namesByCode = useMemo(
    () => new Map((allCountries ?? []).map(c => [c.code, c.name])),
    [allCountries],
  );

  useLayoutEffect(() => {
    navigation.setOptions({ title: country?.name ?? '' });
  }, [navigation, country?.name]);

  if (isLoading) {
    return <LoadingView message="Loading country…" />;
  }
  if (!country) {
    return (
      <ErrorView
        title="Couldn’t load this country"
        message={getErrorMessage(error)}
        onRetry={refetch}
        retrying={isFetching}
      />
    );
  }

  const facts: { icon: IconName; label: string; value: string }[] = [
    { icon: 'map-pin', label: 'Capital', value: country.capital ?? '—' },
    { icon: 'globe', label: 'Region', value: country.region },
    { icon: 'map', label: 'Subregion', value: country.subregion || '—' },
    {
      icon: 'users',
      label: 'Population',
      value: formatNumber(country.population),
    },
    {
      icon: 'maximize',
      label: 'Area',
      value: country.areaKm2 ? `${formatNumber(country.areaKm2)} km²` : '—',
    },
    {
      icon: 'flag',
      label: 'Status',
      value: country.independent ? 'Independent' : 'Territory',
    },
  ];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Image
        source={{ uri: country.flagLargeUrl }}
        style={styles.flag}
        resizeMode="contain"
        accessibilityLabel={
          country.flagDescription ?? `Flag of ${country.name}`
        }
        accessibilityIgnoresInvertColors
      />

      <View style={styles.titleRow}>
        <View style={styles.flex}>
          <AppText variant="title" accessibilityRole="header">
            {country.name}
          </AppText>
          <AppText color="textMuted">{country.officialName}</AppText>
        </View>
        <FavouriteButton country={toFavourite(country)} />
      </View>

      {country.description ? <AppText>{country.description}</AppText> : null}

      <View style={styles.factGrid}>
        {facts.map(fact => (
          <Fact key={fact.label} {...fact} />
        ))}
      </View>

      {country.languages.length > 0 ? (
        <Section title="Languages">
          <View style={styles.tags}>
            {country.languages.map(language => (
              <Tag key={language} label={language} />
            ))}
          </View>
        </Section>
      ) : null}

      {country.currencies.length > 0 ? (
        <Section title="Currencies">
          {country.currencies.map(currency => (
            <View key={currency.code || currency.name} style={styles.listRow}>
              <Icon name="dollar-sign" size={16} color={colors.textMuted} />
              <AppText>{formatCurrency(currency)}</AppText>
            </View>
          ))}
        </Section>
      ) : null}

      {country.timezones.length > 0 ? (
        <Section title="Time zones">
          <View style={styles.tags}>
            {country.timezones.map(zone => (
              <Tag key={zone} label={zone} />
            ))}
          </View>
        </Section>
      ) : null}

      <Section title="Borders">
        {country.borders.length > 0 ? (
          <View style={styles.tags}>
            {country.borders.map(border => (
              <Pressable
                key={border}
                onPress={() => navigation.push('Details', { code: border })}
                accessibilityRole="button"
                accessibilityLabel={`Open ${namesByCode.get(border) ?? border}`}
                style={({ pressed }) => [
                  styles.borderChip,
                  pressed && styles.pressed,
                ]}
              >
                <AppText variant="label" color="primary">
                  {namesByCode.get(border) ?? border}
                </AppText>
                <Icon name="arrow-right" size={14} color={colors.primary} />
              </Pressable>
            ))}
          </View>
        ) : (
          <AppText color="textMuted">
            {country.name} has no land borders.
          </AppText>
        )}
      </Section>

      {country.mapsUrl ? (
        <Button
          title="Open in Maps"
          icon="external-link"
          variant="secondary"
          onPress={() => {
            if (country.mapsUrl) {
              Linking.openURL(country.mapsUrl).catch(() => undefined);
            }
          }}
          fullWidth
        />
      ) : null}
    </ScrollView>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: theme.colors.background },
    content: {
      padding: theme.spacing.lg,
      paddingBottom: theme.spacing.xxl,
      gap: theme.spacing.lg,
      width: '100%',
      maxWidth: theme.maxContentWidth,
      alignSelf: 'center',
    },
    flag: {
      width: '100%',
      aspectRatio: 16 / 10,
      borderRadius: theme.radii.lg,
      backgroundColor: theme.colors.surfaceAlt,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.spacing.sm,
    },
    flex: { flex: 1 },
    factGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing.sm,
    },
    fact: {
      flexGrow: 1,
      flexBasis: '45%',
      gap: theme.spacing.xxs,
      padding: theme.spacing.md,
      borderRadius: theme.radii.md,
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    section: { gap: theme.spacing.sm },
    tags: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
    tag: {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.xs,
      borderRadius: theme.radii.pill,
      backgroundColor: theme.colors.surfaceAlt,
    },
    borderChip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.xs,
      minHeight: theme.touchTarget,
      paddingHorizontal: theme.spacing.lg,
      borderRadius: theme.radii.pill,
      borderWidth: 1,
      borderColor: theme.colors.primary,
    },
    pressed: { opacity: 0.8 },
    listRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
  });
