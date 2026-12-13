import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { AuthScreenProps } from '@/navigation/types';
import { getErrorMessage } from '@/shared/api/errors';
import { AppText, Banner, Button, FormTextField } from '@/shared/components';
import { useThemedStyles, type Theme } from '@/theme';
import { useRegisterMutation } from '../authApi';
import { AuthLayout } from '../components/AuthLayout';
import { registerSchema, type RegisterFormValues } from '../schemas';

export function RegisterScreen({ navigation }: AuthScreenProps<'Register'>) {
  const styles = useThemedStyles(createStyles);
  const [registerUser, { isLoading }] = useRegisterMutation();
  const [serverError, setServerError] = useState<string | null>(null);

  const { control, handleSubmit } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'onTouched',
  });

  const onSubmit = handleSubmit(async ({ confirmPassword: _, ...user }) => {
    setServerError(null);
    try {
      const created = await registerUser(user).unwrap();
      Alert.alert(
        'Account created',
        `Welcome, ${created.firstName}! You can now sign in.`,
        [
          {
            text: 'Go to sign in',
            onPress: () =>
              navigation.popTo('Login', {
                registeredUsername: created.username,
              }),
          },
        ],
        { cancelable: false },
      );
    } catch (error) {
      setServerError(
        getErrorMessage(error, 'Could not create your account. Try again.'),
      );
    }
  });

  return (
    <AuthLayout
      title="Create account"
      subtitle="Join Passport to save the countries you want to visit."
      footer={
        <View style={styles.footer}>
          <AppText color="textMuted">Already have an account?</AppText>
          <Pressable
            onPress={() => navigation.goBack()}
            accessibilityRole="link"
            style={styles.link}
            hitSlop={8}
          >
            <AppText variant="bodyStrong" color="primary">
              Sign in
            </AppText>
          </Pressable>
        </View>
      }
    >
      <View style={styles.row}>
        <View style={styles.flex}>
          <FormTextField
            control={control}
            name="firstName"
            label="First name"
            autoComplete="given-name"
            textContentType="givenName"
          />
        </View>
        <View style={styles.flex}>
          <FormTextField
            control={control}
            name="lastName"
            label="Last name"
            autoComplete="family-name"
            textContentType="familyName"
          />
        </View>
      </View>
      <FormTextField
        control={control}
        name="username"
        label="Username"
        icon="at-sign"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="username-new"
      />
      <FormTextField
        control={control}
        name="email"
        label="Email"
        icon="mail"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
      />
      <FormTextField
        control={control}
        name="password"
        label="Password"
        icon="lock"
        placeholder="At least 8 characters, with a number"
        isPassword
        autoComplete="new-password"
        textContentType="newPassword"
      />
      <FormTextField
        control={control}
        name="confirmPassword"
        label="Confirm password"
        icon="lock"
        isPassword
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="go"
        onSubmitEditing={() => onSubmit()}
      />
      {serverError ? <Banner tone="error" message={serverError} /> : null}
      <Button
        title="Create account"
        icon="user-plus"
        onPress={onSubmit}
        loading={isLoading}
        fullWidth
      />
    </AuthLayout>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: { flexDirection: 'row', gap: theme.spacing.md },
    flex: { flex: 1 },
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
  });
