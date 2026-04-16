import { View, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Pressable } from 'react-native';
import { Text, Button, Input, Card } from '@/components/design-system';
import { colors, spacing } from '@/constants/theme';
import { useOnboardingStore } from '@/store/useOnboardingStore';

const STEP = 5;
const TOTAL = 5;

export default function LiftingNumbersScreen() {
  const insets = useSafeAreaInsets();
  const store = useOnboardingStore();

  const lifts = [
    { key: 'benchPress' as const, label: 'Bench Press', icon: 'barbell-outline' as const },
    { key: 'squat' as const, label: 'Squat', icon: 'body-outline' as const },
    { key: 'deadlift' as const, label: 'Deadlift', icon: 'fitness-outline' as const },
    { key: 'overheadPress' as const, label: 'Overhead Press', icon: 'arrow-up-outline' as const },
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

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.delay(200).springify()}>
          <Text variant="h1" style={styles.title}>
            Current lifting numbers
          </Text>
          <Text variant="bodyMedium" color={colors.textSecondary} style={styles.subtitle}>
            Enter your estimated 1-rep max or leave at 0 if you're unsure. The AI will adjust based on your feedback.
          </Text>

          <View style={styles.lifts}>
            {lifts.map((lift) => (
              <Card key={lift.key} style={styles.liftCard}>
                <View style={styles.liftHeader}>
                  <View style={styles.liftIconWrapper}>
                    <Ionicons name={lift.icon} size={20} color={colors.electricBlue} />
                  </View>
                  <Text variant="bodyLarge">{lift.label}</Text>
                </View>
                <Input
                  value={store[lift.key] > 0 ? String(store[lift.key]) : ''}
                  onChangeText={(v) => store.setLiftingNumber(lift.key, Number(v) || 0)}
                  keyboardType="numeric"
                  placeholder="0"
                  suffix="kg"
                />
              </Card>
            ))}
          </View>

          <View style={styles.hint}>
            <Ionicons name="information-circle" size={16} color={colors.textTertiary} />
            <Text variant="caption" color={colors.textTertiary} style={{ flex: 1, marginLeft: spacing.sm }}>
              Don't worry if you don't know your numbers yet. Our AI will help you find the right starting weights during your first workouts.
            </Text>
          </View>
        </Animated.View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="COMPLETE SETUP"
          onPress={() => {
            store.completeOnboarding();
            router.replace('/(tabs)');
          }}
        />
        <Pressable onPress={() => {
          store.completeOnboarding();
          router.replace('/(tabs)');
        }}>
          <Text variant="bodyMedium" color={colors.textTertiary} align="center">
            Skip for now
          </Text>
        </Pressable>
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
  scrollView: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['3xl'],
    paddingBottom: spacing['3xl'],
  },
  title: { marginBottom: spacing.sm },
  subtitle: { marginBottom: spacing['3xl'] },
  lifts: { gap: spacing.lg },
  liftCard: { gap: spacing.md },
  liftHeader: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
  },
  liftIconWrapper: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: `${colors.electricBlue}15`,
    alignItems: 'center', justifyContent: 'center',
  },
  hint: {
    flexDirection: 'row', alignItems: 'flex-start',
    marginTop: spacing.xxl, paddingHorizontal: spacing.xs,
  },
  footer: {
    paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl,
    gap: spacing.lg, alignItems: 'center',
  },
});
