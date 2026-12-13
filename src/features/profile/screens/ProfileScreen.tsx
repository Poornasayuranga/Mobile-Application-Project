import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { selectCurrentUser } from '@/features/auth/authSlice';
import { signOut } from '@/features/auth/authThunks';
import {
  selectIsDarkMode,
  themeModeChanged,
} from '@/features/settings/themeSlice';
import {
  AppText,
  Avatar,
  Button,
  Icon,
  type IconName,
} from '@/shared/components';
import { useTheme, useThemedStyles, type Theme } from '@/theme';

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: IconName;
  label: string;
  value: string;
}) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.infoRow}>
      <Icon name={icon} size={18} color={colors.textMuted} />
      <View style={styles.flex}>
        <AppText variant="caption" color="textMuted">
          {label}
        </AppText>
        <AppText>{value}</AppText>
      </View>
    </View>
  );
}

export function ProfileScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);
  const isDarkMode = useAppSelector(selectIsDarkMode);
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const [signingOut, setSigningOut] = useState(false);

  if (!user) {
    return null;
  }
  const fullName = `${user.firstName} ${user.lastName}`.trim();

  const confirmSignOut = () =>
    Alert.alert(
      'Sign out?',
      'You will need to sign in again to use Passport.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign out',
          style: 'destructive',
          onPress: async () => {
            setSigningOut(true);
            await dispatch(signOut());
          },
        },
      ],
    );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Avatar uri={user.image} name={fullName} size={88} />
        <AppText variant="title" accessibilityRole="header">
          {fullName}
        </AppText>
        <AppText color="textMuted">@{user.username}</AppText>
      </View>

      <View style={styles.card}>
        <InfoRow icon="mail" label="Email" value={user.email} />
        <InfoRow icon="user" label="Username" value={user.username} />
      </View>

      <View style={styles.card}>
        <View style={styles.settingRow}>
          <Icon
            name={isDarkMode ? 'moon' : 'sun'}
            size={18}
            color={colors.textMuted}
          />
          <AppText style={styles.flex}>Dark mode</AppText>
          <Switch
            value={isDarkMode}
            onValueChange={enabled => {
              dispatch(themeModeChanged(enabled ? 'dark' : 'light'));
            }}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.surface}
            accessibilityLabel="Dark mode"
            testID="dark-mode-switch"
          />
        </View>
      </View>

      <Button
        title="Sign out"
        icon="log-out"
        variant="danger"
        onPress={confirmSignOut}
        loading={signingOut}
        fullWidth
        testID="sign-out"
      />
    </ScrollView>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: theme.colors.background },
    content: {
      padding: theme.spacing.xl,
      gap: theme.spacing.xl,
      width: '100%',
      maxWidth: theme.maxContentWidth,
      alignSelf: 'center',
    },
    header: { alignItems: 'center', gap: theme.spacing.xs },
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radii.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
      paddingHorizontal: theme.spacing.lg,
    },
    infoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
      minHeight: 64,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.border,
    },
    settingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
      minHeight: 64,
    },
    flex: { flex: 1 },
  });
