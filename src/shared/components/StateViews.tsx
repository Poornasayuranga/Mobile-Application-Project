import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTheme, useThemedStyles, type Theme } from '@/theme';
import { AppText } from './AppText';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';

export function LoadingView({ message = 'Loading…' }: { message?: string }) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  return (
    <View
      style={styles.center}
      accessibilityRole="progressbar"
      accessibilityLabel={message}
    >
      <ActivityIndicator size="large" color={colors.primary} />
      <AppText color="textMuted" style={styles.message}>
        {message}
      </AppText>
    </View>
  );
}

type ErrorViewProps = {
  title?: string;
  message: string;
  icon?: IconName;
  onRetry?: () => void;
  retrying?: boolean;
};

export function ErrorView({
  title = 'Something went wrong',
  message,
  icon = 'alert-triangle',
  onRetry,
  retrying,
}: ErrorViewProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.center} accessibilityRole="alert">
      <View style={[styles.badge, { backgroundColor: colors.dangerMuted }]}>
        <Icon name={icon} size={28} color={colors.danger} />
      </View>
      <AppText variant="heading" align="center">
        {title}
      </AppText>
      <AppText color="textMuted" align="center" style={styles.message}>
        {message}
      </AppText>
      {onRetry ? (
        <Button
          title="Retry"
          icon="refresh-cw"
          onPress={onRetry}
          loading={retrying}
          style={styles.action}
          testID="retry-button"
        />
      ) : null}
    </View>
  );
}

type EmptyStateProps = {
  icon: IconName;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({
  icon,
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.center}>
      <View style={[styles.badge, { backgroundColor: colors.primaryMuted }]}>
        <Icon name={icon} size={28} color={colors.primary} />
      </View>
      <AppText variant="heading" align="center">
        {title}
      </AppText>
      {message ? (
        <AppText color="textMuted" align="center" style={styles.message}>
          {message}
        </AppText>
      ) : null}
      {actionLabel && onAction ? (
        <Button
          title={actionLabel}
          variant="secondary"
          onPress={onAction}
          style={styles.action}
        />
      ) : null}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    center: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.spacing.xl,
      gap: theme.spacing.sm,
    },
    badge: {
      width: 64,
      height: 64,
      borderRadius: theme.radii.pill,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: theme.spacing.sm,
    },
    message: { maxWidth: 320 },
    action: { marginTop: theme.spacing.md },
  });
