import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from './Text';
import { colors, spacing, layout } from '@/constants/theme';

interface ListItemProps {
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  title: string;
  subtitle?: string;
  rightText?: string;
  onPress?: () => void;
  showChevron?: boolean;
}

export function ListItem({
  icon,
  iconColor = colors.textSecondary,
  title,
  subtitle,
  rightText,
  onPress,
  showChevron = true,
}: ListItemProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      {icon && (
        <View style={[styles.iconWrapper, { backgroundColor: `${iconColor}15` }]}>
          <Ionicons name={icon} size={20} color={iconColor} />
        </View>
      )}
      <View style={styles.content}>
        <Text variant="bodyLarge">{title}</Text>
        {subtitle && (
          <Text variant="caption" color={colors.textTertiary}>
            {subtitle}
          </Text>
        )}
      </View>
      {rightText && (
        <Text variant="bodySmall" color={colors.textTertiary} style={{ marginRight: spacing.sm }}>
          {rightText}
        </Text>
      )}
      {showChevron && (
        <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.bgSecondary,
    borderRadius: layout.cardRadius,
    marginBottom: spacing.sm,
  },
  pressed: {
    backgroundColor: colors.bgTertiary,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
    gap: 2,
  },
});
