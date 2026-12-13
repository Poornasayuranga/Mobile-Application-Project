import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { AppText, Icon } from '@/shared/components';
import { formatCompactNumber } from '@/shared/utils/format';
import { useTheme, useThemedStyles, type Theme } from '@/theme';
import type { CountrySummary } from '../types';

type Props = {
  country: CountrySummary;
  onPress: (code: string) => void;
  /** Slot on the right, e.g. the favourite button. */
  accessory?: React.ReactNode;
};

function CountryCardComponent({ country, onPress, accessory }: Props) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const location = [country.region, country.capital]
    .filter(Boolean)
    .join(' · ');

  return (
    <Pressable
      onPress={() => onPress(country.code)}
      accessibilityRole="button"
      accessibilityLabel={`${
        country.name
      }, ${location}, population ${formatCompactNumber(country.population)}`}
      accessibilityHint="Opens country details"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      testID={`country-card-${country.code}`}
    >
      <Image
        source={{ uri: country.flagUrl }}
        style={styles.flag}
        resizeMode="cover"
        accessibilityIgnoresInvertColors
      />
      <View style={styles.body}>
        <AppText variant="bodyStrong" numberOfLines={1}>
          {country.name}
        </AppText>
        <AppText variant="caption" color="textMuted" numberOfLines={1}>
          {location}
        </AppText>
        <View style={styles.meta}>
          <Icon name="users" size={12} color={colors.textMuted} />
          <AppText variant="caption" color="textMuted">
            {formatCompactNumber(country.population)}
          </AppText>
          {country.landlocked ? (
            <View style={styles.tag}>
              <AppText variant="caption" color="primary">
                Landlocked
              </AppText>
            </View>
          ) : null}
        </View>
      </View>
      {accessory ?? (
        <Icon name="chevron-right" size={20} color={colors.textMuted} />
      )}
    </Pressable>
  );
}

export const CountryCard = memo(CountryCardComponent);

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
      minHeight: 76,
      padding: theme.spacing.md,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radii.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    pressed: { opacity: 0.85 },
    flag: {
      width: 64,
      height: 44,
      borderRadius: theme.radii.sm,
      backgroundColor: theme.colors.surfaceAlt,
    },
    body: { flex: 1, gap: theme.spacing.xxs },
    meta: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.xs },
    tag: {
      marginLeft: theme.spacing.xs,
      paddingHorizontal: theme.spacing.sm,
      borderRadius: theme.radii.pill,
      backgroundColor: theme.colors.primaryMuted,
    },
  });
