import React, { useCallback, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { FavouriteButton } from '@/features/favourites/components/FavouriteButton';
import { toFavourite } from '@/features/favourites/favouritesSlice';
import type { HomeScreenProps } from '@/navigation/types';
import { getErrorMessage } from '@/shared/api/errors';
import {
  AppText,
  Banner,
  EmptyState,
  ErrorView,
  LoadingView,
} from '@/shared/components';
import { pluralize } from '@/shared/utils/format';
import { useTheme, useThemedStyles, type Theme } from '@/theme';
import { CountryCard } from '../components/CountryCard';
import { FilterChips } from '../components/FilterChips';
import { HomeHeader } from '../components/HomeHeader';
import { SearchBar } from '../components/SearchBar';
import { useGetAllCountriesQuery } from '../countriesApi';
import { describeNoResults } from '../filterCountries';
import { useCountrySearch } from '../hooks/useCountrySearch';
import type { CountrySummary } from '../types';

/** Screens at least this wide (tablets, landscape) show two columns. */
const TWO_COLUMN_MIN_WIDTH = 720;

const EMPTY: CountrySummary[] = [];

export function HomeScreen({ navigation }: HomeScreenProps<'Home'>) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);
  const { width } = useWindowDimensions();
  const columns = width >= TWO_COLUMN_MIN_WIDTH ? 2 : 1;

  const {
    data: countries = EMPTY,
    error,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useGetAllCountriesQuery();

  const search = useCountrySearch(countries);

  // Only show the pull-to-refresh spinner for refreshes the user started.
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await refetch();
    } finally {
      setRefreshing(false);
    }
  }, [refetch]);

  const openDetails = useCallback(
    (code: string) => navigation.navigate('Details', { code }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: CountrySummary }) => (
      <View style={styles.cell}>
        <CountryCard
          country={item}
          onPress={openDetails}
          accessory={<FavouriteButton country={toFavourite(item)} />}
        />
      </View>
    ),
    [openDetails, styles.cell],
  );

  const header = (
    <HomeHeader onAvatarPress={() => navigation.navigate('ProfileTab')} />
  );

  if (isLoading) {
    return (
      <View style={styles.screen}>
        {header}
        <LoadingView message="Loading countries…" />
      </View>
    );
  }

  if (isError && countries.length === 0) {
    return (
      <View style={styles.screen}>
        {header}
        <ErrorView
          title="Couldn’t load countries"
          message={getErrorMessage(error)}
          onRetry={refetch}
          retrying={isFetching}
        />
      </View>
    );
  }

  const listIsEmpty = countries.length === 0;

  return (
    <View style={styles.screen}>
      {header}
      <View style={styles.searchArea}>
        <SearchBar
          value={search.searchText}
          onChangeText={search.setSearchText}
          onClear={() => search.setSearchText('')}
          pending={search.isPending}
        />
      </View>
      <FilterChips
        region={search.region}
        toggles={search.toggles}
        onRegionChange={search.setRegion}
        onToggle={search.toggle}
      />
      <View style={styles.resultsRow}>
        <AppText
          variant="caption"
          color="textMuted"
          accessibilityLiveRegion="polite"
          testID="result-count"
        >
          {search.isFiltering
            ? `Showing ${search.results.length} of ${pluralize(
                countries.length,
                'country',
                'countries',
              )}`
            : pluralize(countries.length, 'country', 'countries')}
        </AppText>
        {search.isFiltering ? (
          <Pressable
            onPress={search.clearAll}
            accessibilityRole="button"
            style={styles.clearButton}
          >
            <AppText variant="label" color="primary">
              Clear all
            </AppText>
          </Pressable>
        ) : null}
      </View>
      {isError ? (
        <View style={styles.banner}>
          <Banner
            tone="error"
            message={`Showing saved results. ${getErrorMessage(error)}`}
          />
        </View>
      ) : null}
      <FlatList
        key={columns}
        data={search.results}
        keyExtractor={item => item.code}
        renderItem={renderItem}
        numColumns={columns}
        columnWrapperStyle={columns > 1 ? styles.row : undefined}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          listIsEmpty ? (
            <EmptyState
              icon="globe"
              title="No countries yet"
              message="The country list came back empty. Pull down or tap below to try again."
              actionLabel="Reload"
              onAction={refetch}
            />
          ) : (
            <EmptyState
              icon="search"
              title="No matches"
              message={describeNoResults(search.filters)}
              actionLabel="Clear filters"
              onAction={search.clearAll}
            />
          )
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        initialNumToRender={12}
        windowSize={11}
        testID="country-list"
      />
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: theme.colors.background },
    searchArea: {
      paddingHorizontal: theme.spacing.lg,
      paddingBottom: theme.spacing.sm,
    },
    resultsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      minHeight: theme.touchTarget,
      paddingLeft: theme.spacing.lg,
      paddingRight: theme.spacing.sm,
    },
    clearButton: {
      minHeight: theme.touchTarget,
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.sm,
    },
    banner: { paddingHorizontal: theme.spacing.lg },
    listContent: {
      flexGrow: 1,
      paddingHorizontal: theme.spacing.lg,
      paddingBottom: theme.spacing.xl,
      gap: theme.spacing.sm,
    },
    row: { gap: theme.spacing.sm },
    cell: { flex: 1 },
  });
