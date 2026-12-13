import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppSelector } from '@/app/hooks';
import { selectCurrentUser } from '@/features/auth/authSlice';
import { AppText, Avatar } from '@/shared/components';
import { useTheme, useThemedStyles, type Theme } from '@/theme';

type Props = { onAvatarPress: () => void };

/** Greets the signed-in user by first name, with their avatar. */
export function HomeHeader({ onAvatarPress }: Props) {
  const user = useAppSelector(selectCurrentUser);
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);
  const firstName = user?.firstName ?? 'traveller';

  return (
    <View
      style={[styles.container, { paddingTop: insets.top + theme.spacing.md }]}
    >
      <View style={styles.text}>
        <AppText variant="caption" color="textMuted">
          Welcome back
        </AppText>
        <AppText variant="title" accessibilityRole="header" numberOfLines={1}>
          Hi, {firstName}
        </AppText>
      </View>
      <Pressable
        onPress={onAvatarPress}
        accessibilityRole="button"
        accessibilityLabel="Open your profile"
        style={styles.avatarButton}
      >
        <Avatar
          uri={user?.image}
          name={`${user?.firstName ?? ''} ${user?.lastName ?? ''}`}
          size={44}
        />
      </Pressable>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.lg,
      paddingBottom: theme.spacing.md,
      backgroundColor: theme.colors.background,
    },
    text: { flex: 1 },
    avatarButton: {
      minWidth: theme.touchTarget,
      minHeight: theme.touchTarget,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
