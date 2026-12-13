import React from 'react';
import {
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useTheme, useThemedStyles, type Theme } from '@/theme';
import { Icon, type IconName } from './Icon';

type Props = {
  icon: IconName;
  onPress: () => void;
  /** Required: icon-only buttons have no visible text for screen readers. */
  accessibilityLabel: string;
  color?: string;
  size?: number;
  selected?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

/** A square, icon-only button that always meets the 48 dp touch target. */
export function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  color,
  size = 22,
  selected,
  style,
  testID,
}: Props) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={selected === undefined ? undefined : { selected }}
      testID={testID}
      style={({ pressed }) => [styles.base, pressed && styles.pressed, style]}
    >
      <Icon name={icon} size={size} color={color ?? colors.text} />
    </Pressable>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    base: {
      width: theme.touchTarget,
      height: theme.touchTarget,
      borderRadius: theme.radii.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pressed: { backgroundColor: theme.colors.surfaceAlt },
  });
