import { View, StyleSheet } from 'react-native';
import { Text } from './Text';
import { colors, spacing, layout } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';

interface StatCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  value: string;
  label: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  compact?: boolean;
}

export function StatCard({
  icon,
  iconColor = colors.electricBlue,
  value,
  label,
  trend,
  trendValue,
  compact = false,
}: StatCardProps) {
  return (
    <View style={[styles.container, compact && styles.compact]}>
      <View style={[styles.iconWrapper, { backgroundColor: `${iconColor}15` }]}>
        <Ionicons name={icon} size={compact ? 16 : 20} color={iconColor} />
      </View>
      <Text variant={compact ? 'h3' : 'h2'} style={styles.value}>
        {value}
      </Text>
      <Text variant="caption" color={colors.textTertiary}>
        {label}
      </Text>
      {trend && trendValue && (
        <View style={styles.trendRow}>
          <Ionicons
            name={trend === 'up' ? 'arrow-up' : trend === 'down' ? 'arrow-down' : 'remove'}
            size={10}
            color={trend === 'up' ? colors.success : trend === 'down' ? colors.error : colors.textTertiary}
          />
          <Text
            variant="caption"
            color={trend === 'up' ? colors.success : trend === 'down' ? colors.error : colors.textTertiary}
            style={{ marginLeft: 2 }}
          >
            {trendValue}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgSecondary,
    borderRadius: layout.cardRadius,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
  },
  compact: {
    padding: spacing.md,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  value: {
    fontVariant: ['tabular-nums'],
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
});
