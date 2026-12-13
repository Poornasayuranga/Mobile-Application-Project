import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme, useThemedStyles, type Theme } from '@/theme';
import { AppText } from './AppText';
import { Icon } from './Icon';

type Tone = 'error' | 'success' | 'info';

type Props = { tone: Tone; message: string; testID?: string };

/** An inline message box, e.g. a server error above a form's submit button. */
export function Banner({ tone, message, testID }: Props) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const config = {
    error: {
      icon: 'alert-circle',
      fg: colors.danger,
      bg: colors.dangerMuted,
    },
    success: {
      icon: 'check-circle',
      fg: colors.primary,
      bg: colors.primaryMuted,
    },
    info: { icon: 'info', fg: colors.textMuted, bg: colors.surfaceAlt },
  } as const;
  const { icon, fg, bg } = config[tone];

  return (
    <View
      style={[styles.container, { backgroundColor: bg }]}
      accessibilityRole={tone === 'error' ? 'alert' : undefined}
      accessibilityLiveRegion="polite"
      testID={testID}
    >
      <Icon name={icon} size={18} color={fg} />
      <AppText variant="label" style={[styles.text, { color: fg }]}>
        {message}
      </AppText>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.spacing.sm,
      padding: theme.spacing.md,
      borderRadius: theme.radii.md,
      marginBottom: theme.spacing.lg,
    },
    text: { flex: 1 },
  });
