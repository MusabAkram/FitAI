import { View, TextInput, StyleSheet, type TextInputProps } from 'react-native';
import { Text } from './Text';
import { colors, typography, layout, spacing } from '@/constants/theme';

interface InputProps extends TextInputProps {
  label?: string;
  suffix?: string;
  error?: string;
}

export function Input({ label, suffix, error, style, ...props }: InputProps) {
  return (
    <View style={styles.container}>
      {label && (
        <Text variant="labelSmall" color={colors.textTertiary} style={styles.label}>
          {label}
        </Text>
      )}
      <View style={[styles.inputWrapper, error && styles.inputError]}>
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={colors.textTertiary}
          selectionColor={colors.electricBlue}
          {...props}
        />
        {suffix && (
          <Text variant="bodyMedium" color={colors.textTertiary} style={styles.suffix}>
            {suffix}
          </Text>
        )}
      </View>
      {error && (
        <Text variant="caption" color={colors.error} style={styles.error}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgTertiary,
    borderRadius: layout.inputRadius,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    height: 52,
  },
  inputError: {
    borderColor: colors.error,
  },
  input: {
    flex: 1,
    ...typography.bodyLarge,
    color: colors.textPrimary,
  },
  suffix: {
    marginLeft: spacing.sm,
  },
  error: {
    marginTop: spacing.xs,
  },
});
