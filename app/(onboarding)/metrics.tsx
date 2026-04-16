import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Pressable } from 'react-native';
import { Text, Button, Input } from '@/components/design-system';
import { colors, spacing } from '@/constants/theme';
import { useOnboardingStore } from '@/store/useOnboardingStore';

const STEP = 2;
const TOTAL = 5;

export default function MetricsScreen() {
  const insets = useSafeAreaInsets();
  const { age, height, weight, setAge, setHeight, setWeight } = useOnboardingStore();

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
          Your body metrics
        </Text>
        <Text variant="bodyMedium" color={colors.textSecondary} style={styles.subtitle}>
          We'll use these to calculate your calorie targets and suggest appropriate weights.
        </Text>

        <View style={styles.inputGroup}>
          <Input
            label="AGE"
            value={String(age)}
            onChangeText={(v) => setAge(Number(v) || 0)}
            keyboardType="numeric"
            suffix="years"
          />

          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Input
                label="HEIGHT"
                value={String(height)}
                onChangeText={(v) => setHeight(Number(v) || 0)}
                keyboardType="numeric"
                suffix="cm"
              />
            </View>
            <View style={{ width: spacing.lg }} />
            <View style={{ flex: 1 }}>
              <Input
                label="WEIGHT"
                value={String(weight)}
                onChangeText={(v) => setWeight(Number(v) || 0)}
                keyboardType="numeric"
                suffix="kg"
              />
            </View>
          </View>
        </View>

        <View style={styles.bmiCard}>
          <View style={styles.bmiHeader}>
            <Ionicons name="analytics" size={18} color={colors.electricBlue} />
            <Text variant="labelSmall" color={colors.textTertiary} style={{ marginLeft: spacing.sm, textTransform: 'uppercase' }}>
              ESTIMATED BMI
            </Text>
          </View>
          <Text variant="h2" color={colors.limePulse}>
            {height > 0 ? (weight / ((height / 100) ** 2)).toFixed(1) : '—'}
          </Text>
          <Text variant="caption" color={colors.textTertiary}>
            {getBMICategory(height > 0 ? weight / ((height / 100) ** 2) : 0)}
          </Text>
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <Button
          title="CONTINUE"
          onPress={() => router.push('/(onboarding)/fitness-level')}
          disabled={age <= 0 || height <= 0 || weight <= 0}
        />
      </View>
    </View>
  );
}

function getBMICategory(bmi: number): string {
  if (bmi <= 0) return '';
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.bgSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    marginTop: spacing.lg,
  },
  progressDot: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.bgTertiary,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['3xl'],
  },
  title: {
    marginBottom: spacing.sm,
  },
  subtitle: {
    marginBottom: spacing['3xl'],
  },
  inputGroup: {
    gap: spacing.xl,
  },
  row: {
    flexDirection: 'row',
  },
  bmiCard: {
    backgroundColor: colors.bgSecondary,
    borderRadius: 16,
    padding: spacing.lg,
    marginTop: spacing.xxl,
    gap: spacing.xs,
  },
  bmiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },
});
