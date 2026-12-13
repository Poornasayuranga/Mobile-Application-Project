import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { bootstrapApp } from '@/app/bootstrap';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { selectAuthStatus } from '@/features/auth/authSlice';
import { LoadingView } from '@/shared/components';
import { useTheme } from '@/theme';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Shows the auth flow or the main tabs depending on isAuthenticated.
 * Because only one of the two screens is ever registered, the user cannot
 * navigate "back" into the auth flow after signing in (or vice versa).
 */
export function RootNavigator() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectAuthStatus);
  const { colors } = useTheme();

  useEffect(() => {
    dispatch(bootstrapApp());
  }, [dispatch]);

  if (status === 'restoring') {
    return (
      <View style={[styles.splash, { backgroundColor: colors.background }]}>
        <LoadingView message="Opening your passport…" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {status === 'authenticated' ? (
        <Stack.Screen name="Main" component={MainTabs} />
      ) : (
        <Stack.Screen
          name="Auth"
          component={AuthStack}
          options={{ animationTypeForReplace: 'pop' }}
        />
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  splash: { flex: 1 },
});
