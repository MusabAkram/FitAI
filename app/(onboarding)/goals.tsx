import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Pressable } from 'react-native';
import { Text, Button, OptionCard } from '@/components/design-system';
import { colors, spacing } from '@/constants/theme';
import { useOnboardingStore } from '@/store/useOnboardingStore';
import type { FitnessGoal } from '@/types';

const STEP = 4;
const TOTAL = 5;

export default function GoalsScreen() {
  const insets = useSafeAreaInsets();
  const { goals, toggleGoal } = useOnboardingStore();

  const options: { value: FitnessGoal; icon: keyof typeof Ionicons.glyphMap; title: string; subtitle: string; color: string }[] = [
    {
      value: 'muscle_gain',
      icon: 'barbell',
      title: 'Build Muscle',
      subtitle: 'Hypertrophy-focused training',
      color: colors.electricBlue,
    },
    {
      value: 'weight_loss',
      icon: 'flame',
      title: 'Lose Fat',
      subtitle: 'Calorie deficit with strength maintenance',
      color: colors.coralBurn,
    },
    {
      value: 'strength',
      icon: 'trophy',
      title: 'Get Stronger',
      subtitle: 'Progressive overload and compound lifts',
      color: colors.amberGlow,
    },
    {
      value: 'general_fitness',
      icon: 'heart',
      title: 'Improve Fitness',
      subtitle: 'Overall health and conditioning',
      color: colors.cyanFlow,
    },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16, paddingBottom: insets.bottom }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </Pressable>
        <Text variant="labelSmall" color={colors.textTertiary}>
          STEP {STEP} OF {TOTAL}
        </Text>
      </View>

      <View style={styles.progressRow}>
        {Array.from({ length: TOTAL }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.progressDot,
              i < STEP && { backgroundColor: colors.electricBlue },
            ]}
          />
        ))}
      </View>

      <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.content}>
        <Text variant="h1" style={styles.title}>
          What are your goals?
        </Text>
        <Text variant="bodyMedium" color={colors.textSecondary} style={styles.subtitle}>
          Select one or more. Our AI will craft your routine around these priorities.
        </Text>

        <View style={styles.options}>
          {options.map((opt) => (
            <OptionCard
              key={opt.value}
              icon={opt.icon}
              title={opt.title}
              subtitle={opt.subtitle}
              selected={goals.includes(opt.value)}
              onPress={() => toggleGoal(opt.value)}
              accentColor={opt.color}
            />
          ))}
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <Button
          title="CONTINUE"
          onPress={() => router.push('/(onboarding)/lifting-numbers')}
          disabled={goals.length === 0}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bgPrimary },
  header: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', paddingHorizontal: spacing.xl,
  },
  backButton: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: colors.bgSecondary,
    alignItems: 'center', justifyContent: 'center',
  },
  progressRow: {
    flexDirection: 'row', gap: spacing.sm,
    paddingHorizontal: spacing.xl, marginTop: spacing.lg,
  },
  progressDot: {
    flex: 1, height: 3, borderRadius: 2,
    backgroundColor: colors.bgTertiary,
  },
  content: {
    flex: 1, paddingHorizontal: spacing.xl,
    paddingTop: spacing['3xl'],
  },
  title: { marginBottom: spacing.sm },
  subtitle: { marginBottom: spacing['3xl'] },
  options: {},
  footer: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl },
});
