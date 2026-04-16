import { Text as RNText, type TextProps as RNTextProps, StyleSheet } from 'react-native';
import { colors, typography } from '@/constants/theme';

type Variant = keyof typeof typography;

interface TextProps extends RNTextProps {
  variant?: Variant;
  color?: string;
  align?: 'left' | 'center' | 'right';
}

export function Text({
  variant = 'bodyMedium',
  color = colors.textPrimary,
  align,
  style,
  ...props
}: TextProps) {
  return (
    <RNText
      style={[
        typography[variant],
        { color },
        align ? { textAlign: align } : undefined,
        style,
      ]}
      {...props}
    />
  );
}
