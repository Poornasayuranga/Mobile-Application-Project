import React, { useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { useTheme, useThemedStyles, type Theme } from '@/theme';
import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';
import { IconButton } from './IconButton';

type Props = Omit<TextInputProps, 'style'> & {
  label: string;
  error?: string;
  icon?: IconName;
  /** Shows an eye button that reveals or hides the value. */
  isPassword?: boolean;
};

export function TextField({
  label,
  error,
  icon,
  isPassword = false,
  onFocus,
  onBlur,
  ...inputProps
}: Props) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(isPassword);

  const borderColor = error
    ? colors.danger
    : focused
    ? colors.primary
    : colors.border;

  return (
    <View style={styles.container}>
      <AppText variant="label" color="textMuted" style={styles.label}>
        {label}
      </AppText>
      <View style={[styles.inputRow, { borderColor }]}>
        {icon ? <Icon name={icon} size={18} color={colors.textMuted} /> : null}
        <TextInput
          {...inputProps}
          accessibilityLabel={label}
          accessibilityHint={error}
          secureTextEntry={hidden}
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          onFocus={e => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={e => {
            setFocused(false);
            onBlur?.(e);
          }}
        />
        {isPassword ? (
          <IconButton
            icon={hidden ? 'eye' : 'eye-off'}
            size={18}
            color={colors.textMuted}
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            onPress={() => setHidden(h => !h)}
          />
        ) : null}
      </View>
      {error ? (
        <View style={styles.errorRow} accessibilityLiveRegion="polite">
          <Icon name="alert-circle" size={14} color={colors.danger} />
          <AppText variant="caption" color="danger" style={styles.errorText}>
            {error}
          </AppText>
        </View>
      ) : null}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: { marginBottom: theme.spacing.lg },
    label: { marginBottom: theme.spacing.xs },
    inputRow: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: theme.touchTarget,
      borderWidth: 1.5,
      borderRadius: theme.radii.md,
      backgroundColor: theme.colors.surface,
      paddingLeft: theme.spacing.md,
      gap: theme.spacing.sm,
    },
    input: {
      flex: 1,
      minHeight: theme.touchTarget,
      color: theme.colors.text,
      fontSize: theme.typography.body.fontSize,
      paddingRight: theme.spacing.md,
    },
    errorRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.xs,
      marginTop: theme.spacing.xs,
    },
    errorText: { flex: 1 },
  });
