import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAppDispatch } from '@/app/hooks';
import type { AuthScreenProps } from '@/navigation/types';
import { AppText, Banner, Button, FormTextField } from '@/shared/components';
import { useThemedStyles, type Theme } from '@/theme';
import { signIn } from '../authThunks';
import { AuthLayout } from '../components/AuthLayout';
import { loginSchema, type LoginFormValues } from '../schemas';

/** DummyJSON's public test account. */
export const DEMO_CREDENTIALS: LoginFormValues = {
  username: 'emilys',
  password: 'emilyspass',
};

export function LoginScreen({ navigation, route }: AuthScreenProps<'Login'>) {
  const dispatch = useAppDispatch();
  const styles = useThemedStyles(createStyles);
  const [serverError, setServerError] = useState<string | null>(null);
  const registeredUsername = route.params?.registeredUsername;

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
    mode: 'onTouched',
  });

  const onSubmit = handleSubmit(async values => {
    setServerError(null);
    const result = await dispatch(signIn(values));
    if (signIn.rejected.match(result)) {
      setServerError(result.payload ?? 'Sign in failed. Please try again.');
    }
    // On success the root navigator swaps to the main tabs by itself.
  });

  return (
    <AuthLayout
      title="Passport"
      subtitle="Explore the world and plan your travel wishlist."
      footer={
        <View style={styles.footer}>
          <AppText color="textMuted">New here?</AppText>
          <Pressable
            onPress={() => navigation.navigate('Register')}
            accessibilityRole="link"
            style={styles.link}
            hitSlop={8}
          >
            <AppText variant="bodyStrong" color="primary">
              Create an account
            </AppText>
          </Pressable>
        </View>
      }
    >
      {registeredUsername ? (
        <Banner
          tone="success"
          message={`Account “${registeredUsername}” created. DummyJSON only simulates sign-ups, so sign in with the demo account to continue.`}
        />
      ) : null}
      <FormTextField
        control={control}
        name="username"
        label="Username"
        icon="user"
        placeholder="e.g. emilys"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="username"
        textContentType="username"
        returnKeyType="next"
        testID="login-username"
      />
      <FormTextField
        control={control}
        name="password"
        label="Password"
        icon="lock"
        placeholder="Your password"
        isPassword
        autoComplete="password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={() => onSubmit()}
        testID="login-password"
      />
      {serverError ? (
        <Banner tone="error" message={serverError} testID="login-error" />
      ) : null}
      <Button
        title="Sign in"
        icon="log-in"
        onPress={onSubmit}
        loading={isSubmitting}
        fullWidth
        testID="login-submit"
      />
      <Button
        title="Use demo account"
        variant="ghost"
        onPress={() => {
          setServerError(null);
          reset(DEMO_CREDENTIALS);
        }}
        fullWidth
        style={styles.demoButton}
        accessibilityHint="Fills in the DummyJSON test username and password"
      />
    </AuthLayout>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    footer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing.xs,
      marginTop: theme.spacing.lg,
    },
    link: {
      minHeight: theme.touchTarget,
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.xs,
    },
    demoButton: { marginTop: theme.spacing.sm },
  });
