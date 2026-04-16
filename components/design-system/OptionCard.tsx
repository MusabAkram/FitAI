import { View, Pressable, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Text } from './Text';
import { colors, spacing, layout } from '@/constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface OptionCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  selected?: boolean;
  onPress: () => void;
  accentColor?: string;
}

export function OptionCard({
  icon,
  title,
  subtitle,
  selected = false,
  onPress,
  accentColor = colors.electricBlue,
}: OptionCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => {
        scale.value = withSpring(0.97, { damping: 15, stiffness: 400 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 15, stiffness: 400 });
      }}
      style={[
        animatedStyle,
        styles.container,
        selected && { borderColor: accentColor, backgroundColor: `${accentColor}10` },
      ]}
    >
      <View style={[styles.iconWrapper, { backgroundColor: selected ? `${accentColor}20` : colors.bgTertiary }]}>
        <Ionicons name={icon} size={24} color={selected ? accentColor : colors.textTertiary} />
      </View>
      <View style={styles.textContainer}>
        <Text variant="bodyLarge" color={selected ? colors.textPrimary : colors.textSecondary}>
          {title}
        </Text>
        {subtitle && (
          <Text variant="caption" color={colors.textTertiary}>
            {subtitle}
          </Text>
        )}
      </View>
      {selected && (
        <View style={[styles.checkmark, { backgroundColor: accentColor }]}>
          <Ionicons name="checkmark" size={14} color={colors.textPrimary} />
        </View>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgSecondary,
    borderRadius: layout.cardRadius,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    flex: 1,
    marginLeft: spacing.lg,
    gap: 2,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
