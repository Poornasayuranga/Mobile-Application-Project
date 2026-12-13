import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText, Icon } from '@/shared/components';
import { useTheme, useThemedStyles, type Theme } from '@/theme';

type Props = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

/** Shared shell for the Login and Register screens. */
export function AuthLayout({ title, subtitle, children, footer }: Props) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>
            <View style={styles.logo}>
              <Icon name="globe" size={32} color={colors.onPrimary} />
            </View>
            <AppText variant="display" accessibilityRole="header">
              {title}
            </AppText>
            <AppText color="textMuted" style={styles.subtitle}>
              {subtitle}
            </AppText>
            <View style={styles.card}>{children}</View>
            {footer}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: theme.colors.background },
    flex: { flex: 1 },
    scroll: {
      flexGrow: 1,
      justifyContent: 'center',
      padding: theme.spacing.xl,
    },
    content: {
      width: '100%',
      maxWidth: theme.maxContentWidth,
      alignSelf: 'center',
    },
    logo: {
      width: 64,
      height: 64,
      borderRadius: theme.radii.lg,
      backgroundColor: theme.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: theme.spacing.lg,
    },
    subtitle: { marginTop: theme.spacing.xs, marginBottom: theme.spacing.xl },
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radii.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
      padding: theme.spacing.xl,
    },
  });
