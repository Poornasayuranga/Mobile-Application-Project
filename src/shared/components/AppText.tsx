import React from 'react';
import { Text, type TextProps } from 'react-native';
import { useTheme, type ColorPalette, type TypographyVariant } from '@/theme';

type Props = TextProps & {
  variant?: TypographyVariant;
  color?: keyof ColorPalette;
  align?: 'left' | 'center' | 'right';
};

/** Text that always uses a typography token and a palette colour. */
export function AppText({
  variant = 'body',
  color = 'text',
  align,
  style,
  ...rest
}: Props) {
  const theme = useTheme();
  return (
    <Text
      style={[
        theme.typography[variant],
        { color: theme.colors[color], textAlign: align },
        style,
      ]}
      {...rest}
    />
  );
}
