import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { AppText, Icon } from '@/shared/components';
import { useTheme, useThemedStyles, type Theme } from '@/theme';
import {
  REGIONS,
  TOGGLE_LABELS,
  type RegionFilter,
  type ToggleFilters,
} from '../filterCountries';

type ChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  testID?: string;
};

function Chip({ label, selected, onPress, testID }: ChipProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      // 40 dp tall + 4 dp hit slop above and below = 48 dp touch target.
      hitSlop={{ top: 4, bottom: 4 }}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.chipSelected,
        pressed && styles.pressed,
      ]}
      testID={testID}
    >
      {selected ? (
        <Icon name="check" size={14} color={colors.onPrimary} />
      ) : null}
      <AppText
        variant="label"
        style={{ color: selected ? colors.onPrimary : colors.text }}
      >
        {label}
      </AppText>
    </Pressable>
  );
}

type Props = {
  region: RegionFilter;
  toggles: ToggleFilters;
  onRegionChange: (region: RegionFilter) => void;
  onToggle: (key: keyof ToggleFilters) => void;
};

/** One horizontal row: single-select region chips, then on/off chips. */
export function FilterChips({
  region,
  toggles,
  onRegionChange,
  onToggle,
}: Props) {
  const styles = useThemedStyles(createStyles);
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      keyboardShouldPersistTaps="handled"
      accessibilityLabel="Filters"
    >
      {REGIONS.map(r => (
        <Chip
          key={r}
          label={r}
          selected={region === r}
          onPress={() => onRegionChange(r)}
          testID={`chip-region-${r}`}
        />
      ))}
      <View style={styles.divider} />
      {(Object.keys(TOGGLE_LABELS) as (keyof ToggleFilters)[]).map(key => (
        <Chip
          key={key}
          label={TOGGLE_LABELS[key]}
          selected={toggles[key]}
          onPress={() => onToggle(key)}
          testID={`chip-${key}`}
        />
      ))}
    </ScrollView>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      gap: theme.spacing.sm,
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.xs,
      alignItems: 'center',
    },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.xs,
      minHeight: theme.touchTarget - 8,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.radii.pill,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    chipSelected: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    pressed: { opacity: 0.8 },
    divider: {
      width: 1,
      height: 24,
      backgroundColor: theme.colors.border,
    },
  });
