import { Pressable, StyleSheet } from 'react-native';
import { Text } from './Text';
import { colors, spacing, layout } from '@/constants/theme';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  color?: string;
}

export function Chip({ label, selected = false, onPress, color = colors.electricBlue }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        selected && { backgroundColor: `${color}20`, borderColor: color },
      ]}
    >
      <Text
        variant="labelSmall"
        color={selected ? color : colors.textTertiary}
        style={{ textTransform: 'none', letterSpacing: 0 }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: layout.chipRadius,
    backgroundColor: colors.bgTertiary,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
