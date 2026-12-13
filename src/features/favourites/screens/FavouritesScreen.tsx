import React, { useCallback } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import type { FavouritesScreenProps } from '@/navigation/types';
import { AppText, EmptyState } from '@/shared/components';
import { pluralize } from '@/shared/utils/format';
import { useThemedStyles, type Theme } from '@/theme';
import { FavouriteRow } from '../components/FavouriteRow';
import {
  favouriteRemoved,
  selectFavourites,
  type FavouriteCountry,
} from '../favouritesSlice';

export function FavouritesScreen({
  navigation,
}: FavouritesScreenProps<'Favourites'>) {
  const dispatch = useAppDispatch();
  const styles = useThemedStyles(createStyles);
  // Read from Redux (hydrated from storage), so this works with no network.
  const favourites = useAppSelector(selectFavourites);

  const openDetails = useCallback(
    (code: string) => navigation.navigate('Details', { code }),
    [navigation],
  );
  const remove = useCallback(
    (code: string) => dispatch(favouriteRemoved(code)),
    [dispatch],
  );

  const renderItem = useCallback(
    ({ item }: { item: FavouriteCountry }) => (
      <FavouriteRow item={item} onPress={openDetails} onRemove={remove} />
    ),
    [openDetails, remove],
  );

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      data={favourites}
      keyExtractor={item => item.code}
      renderItem={renderItem}
      ListHeaderComponent={
        favourites.length > 0 ? (
          <AppText variant="caption" color="textMuted" style={styles.count}>
            {pluralize(favourites.length, 'country', 'countries')} on your
            wishlist
          </AppText>
        ) : undefined
      }
      ListEmptyComponent={
        <EmptyState
          icon="heart"
          title="Your travel wishlist is empty"
          message="Tap the heart on any country to save it here."
          actionLabel="Explore countries"
          onAction={() => navigation.navigate('HomeTab', { screen: 'Home' })}
        />
      }
      testID="favourites-list"
    />
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: theme.colors.background },
    content: {
      flexGrow: 1,
      gap: theme.spacing.sm,
      padding: theme.spacing.lg,
      width: '100%',
      maxWidth: theme.maxContentWidth,
      alignSelf: 'center',
    },
    count: { marginBottom: theme.spacing.xs },
  });
