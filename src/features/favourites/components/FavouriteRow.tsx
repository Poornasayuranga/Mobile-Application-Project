import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { AppText, IconButton } from '@/shared/components';
import { useTheme, useThemedStyles, type Theme } from '@/theme';
import type { FavouriteCountry } from '../favouritesSlice';

type Props = {
  item: FavouriteCountry;
  onPress: (code: string) => void;
  onRemove: (code: string) => void;
};

function FavouriteRowComponent({ item, onPress, onRemove }: Props) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const subtitle = [item.region, item.capital].filter(Boolean).join(' · ');

  return (
    <Pressable
      onPress={() => onPress(item.code)}
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, ${subtitle}`}
      accessibilityHint="Opens country details"
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      testID={`favourite-row-${item.code}`}
    >
      <Image
        source={{ uri: item.flagUrl }}
        style={styles.flag}
        accessibilityIgnoresInvertColors
      />
      <View style={styles.body}>
        <AppText variant="bodyStrong" numberOfLines={1}>
          {item.name}
        </AppText>
        <AppText variant="caption" color="textMuted" numberOfLines={1}>
          {subtitle}
        </AppText>
      </View>
      <IconButton
        icon="trash-2"
        color={colors.danger}
        accessibilityLabel={`Remove ${item.name} from wishlist`}
        onPress={() => onRemove(item.code)}
        testID={`remove-${item.code}`}
      />
    </Pressable>
  );
}

export const FavouriteRow = memo(FavouriteRowComponent);

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
      minHeight: 72,
      paddingLeft: theme.spacing.md,
      paddingRight: theme.spacing.xs,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radii.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    pressed: { opacity: 0.85 },
    flag: {
      width: 56,
      height: 38,
      borderRadius: theme.radii.sm,
      backgroundColor: theme.colors.surfaceAlt,
    },
    body: { flex: 1, gap: theme.spacing.xxs },
  });
