import React from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { IconButton } from '@/shared/components';
import { useTheme } from '@/theme';
import {
  favouriteToggled,
  selectIsFavourite,
  type FavouriteCountry,
} from '../favouritesSlice';

type Props = { country: FavouriteCountry };

/** Heart toggle used on list cards and on the Details screen. */
export function FavouriteButton({ country }: Props) {
  const dispatch = useAppDispatch();
  const { colors } = useTheme();
  const isFavourite = useAppSelector(state =>
    selectIsFavourite(state, country.code),
  );

  return (
    <IconButton
      icon="heart"
      color={isFavourite ? colors.favourite : colors.textMuted}
      selected={isFavourite}
      accessibilityLabel={
        isFavourite
          ? `Remove ${country.name} from wishlist`
          : `Add ${country.name} to wishlist`
      }
      onPress={() => dispatch(favouriteToggled(country))}
      style={isFavourite ? { backgroundColor: colors.dangerMuted } : undefined}
      testID={`favourite-${country.code}`}
    />
  );
}
