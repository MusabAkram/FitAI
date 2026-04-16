import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Pressable } from 'react-native';
import { Text, Button, OptionCard } from '@/components/design-system';
import { colors, spacing } from '@/constants/theme';
import { useOnboardingStore } from '@/store/useOnboardingStore';
import type { FitnessLevel } from '@/types';

const STEP = 3;
const TOTAL = 5;

export default function FitnessLevelScreen() {
  const insets = useSafeAreaInsets();
  const { fitnessLevel, setFitnessLevel } = useOnboardingStore();

  const options: { value: FitnessLevel; icon: keyof typeof Ionicons.glyphMap; title: string; subtitle: string }[] = [
    {
      value: 'beginner',
      icon: 'leaf',
      title: 'Beginner',
      subtitle: 'New to working out or returning after a break',
    },
    {
      value: 'intermediate',
      icon: 'barbell',
      title: 'Intermediate',
      subtitle: '1-3 years of consistent training',
    },
    {
      value: 'advanced',
      icon: 'trophy',
      title: 'Advanced',
      subtitle: '3+ years with solid technique and knowledge',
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
          Your experience level
        </Text>
        <Text variant="bodyMedium" color={colors.textSecondary} style={styles.subtitle}>
          This helps our AI calibrate exercise difficulty and progression speed.
        </Text>

        <View style={styles.options}>
          {options.map((opt) => (
            <OptionCard
              key={opt.value}
              icon={opt.icon}
              title={opt.title}
              subtitle={opt.subtitle}
              selected={fitnessLevel === opt.value}
              onPress={() => setFitnessLevel(opt.value)}
            />
          ))}
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <Button
          title="CONTINUE"
          onPress={() => router.push('/(onboarding)/goals')}
          disabled={!fitnessLevel}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bgPrimary },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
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
