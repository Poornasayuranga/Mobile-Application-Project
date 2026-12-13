import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme';
import { AppText } from './AppText';

type Props = { uri?: string; name: string; size?: number };

/** Profile picture with an initials fallback when there is no image. */
export function Avatar({ uri, name, size = 40 }: Props) {
  const { colors } = useTheme();
  const [failed, setFailed] = useState(false);
  const dimensions = { width: size, height: size, borderRadius: size / 2 };
  const initials = name
    .split(' ')
    .map(part => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (uri && !failed) {
    return (
      <Image
        source={{ uri }}
        style={[dimensions, { backgroundColor: colors.surfaceAlt }]}
        onError={() => setFailed(true)}
        accessibilityIgnoresInvertColors
        accessible={false}
      />
    );
  }
  return (
    <View
      style={[
        styles.fallback,
        dimensions,
        { backgroundColor: colors.primaryMuted },
      ]}
    >
      <AppText variant="bodyStrong" color="primary">
        {initials}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: { alignItems: 'center', justifyContent: 'center' },
});
