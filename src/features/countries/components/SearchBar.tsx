import React from 'react';
import { ActivityIndicator, StyleSheet, TextInput, View } from 'react-native';
import { Icon, IconButton } from '@/shared/components';
import { useTheme, useThemedStyles, type Theme } from '@/theme';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onClear: () => void;
  /** True while typing has not settled yet (debounce still waiting). */
  pending?: boolean;
  placeholder?: string;
};

export function SearchBar({
  value,
  onChangeText,
  onClear,
  pending = false,
  placeholder = 'Search countries, capitals or codes',
}: Props) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.container}>
      <Icon name="search" size={18} color={colors.textMuted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        style={styles.input}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="never"
        accessibilityLabel="Search countries"
        testID="search-input"
      />
      {pending ? (
        <ActivityIndicator
          size="small"
          color={colors.textMuted}
          accessibilityLabel="Searching"
          testID="search-pending"
        />
      ) : null}
      {value ? (
        <IconButton
          icon="x"
          size={18}
          color={colors.textMuted}
          accessibilityLabel="Clear search"
          onPress={onClear}
          testID="search-clear"
        />
      ) : null}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      minHeight: theme.touchTarget,
      paddingLeft: theme.spacing.md,
      borderRadius: theme.radii.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    input: {
      flex: 1,
      minHeight: theme.touchTarget,
      color: theme.colors.text,
      fontSize: theme.typography.body.fontSize,
    },
  });
