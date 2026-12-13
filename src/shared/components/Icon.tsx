import React from 'react';
import {
  Feather,
  type FeatherIconName,
} from '@react-native-vector-icons/feather/static';
import { useTheme } from '@/theme';

export type IconName = FeatherIconName;

type Props = {
  name: IconName;
  size?: number;
  color?: string;
};

/** The only icon component in the app: every icon is a Feather icon. */
export function Icon({ name, size = 20, color }: Props) {
  const { colors } = useTheme();
  return (
    <Feather
      name={name}
      size={size}
      color={color ?? colors.text}
      accessible={false}
      importantForAccessibility="no"
    />
  );
}
