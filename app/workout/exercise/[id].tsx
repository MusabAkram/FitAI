import { View, StyleSheet, Pressable } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  Text,
  Card,
  Chip,
  ScreenContainer,
  SectionHeader,
} from '@/components/design-system';
import { colors, spacing, gradients, layout } from '@/constants/theme';
import { mockWorkoutPlans } from '@/data/mockData';

export default function ExerciseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // Find the exercise across all workouts
  const exercise = mockWorkoutPlans
    .flatMap((w) => w.exercises)
    .find((e) => e.id === id) ?? mockWorkoutPlans[0].exercises[0];

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </Pressable>
        <Text variant="h3">Exercise Detail</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Demo Placeholder */}
      <Animated.View entering={FadeInDown.delay(100).springify()}>
        <Card style={styles.demoCard}>
          <LinearGradient
            colors={['rgba(45, 122, 255, 0.08)', 'rgba(139, 92, 246, 0.04)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.demoContent}>
            <View style={styles.playButton}>
              <LinearGradient
                colors={[...gradients.primaryCTA]}
                style={styles.playGradient}
              >
                <Ionicons name="play" size={32} color={colors.textPrimary} />
              </LinearGradient>
            </View>
            <Text variant="bodyMedium" color={colors.textSecondary} style={{ marginTop: spacing.lg }}>
              Exercise demonstration video
            </Text>
            <Text variant="caption" color={colors.textTertiary}>
              AI model showing proper form
            </Text>
          </View>
        </Card>
      </Animated.View>

      {/* Exercise Info */}
      <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.infoSection}>
        <Text variant="h1">{exercise.name}</Text>
        <View style={styles.chipRow}>
          {exercise.muscleGroups.map((mg) => (
            <Chip key={mg} label={mg} selected />
          ))}
          <Chip label={exercise.equipment} />
        </View>
      </Animated.View>

      {/* Prescription */}
      <Animated.View entering={FadeInDown.delay(300).springify()}>
        <SectionHeader title="Prescription" />
        <View style={styles.prescriptionGrid}>
          <Card style={styles.prescriptionCard}>
            <Text variant="overline" color={colors.textTertiary}>
              SETS
            </Text>
            <Text variant="displaySmall" color={colors.electricBlue}>
              {exercise.sets}
            </Text>
          </Card>
          <Card style={styles.prescriptionCard}>
            <Text variant="overline" color={colors.textTertiary}>
              REPS
            </Text>
            <Text variant="displaySmall" color={colors.limePulse}>
              {exercise.reps}
            </Text>
          </Card>
          <Card style={styles.prescriptionCard}>
            <Text variant="overline" color={colors.textTertiary}>
              WEIGHT
            </Text>
            <Text variant="displaySmall" color={colors.amberGlow}>
              {exercise.weight ?? '—'}
              {exercise.weight && <Text variant="bodySmall" color={colors.textTertiary}>kg</Text>}
            </Text>
          </Card>
          <Card style={styles.prescriptionCard}>
            <Text variant="overline" color={colors.textTertiary}>
              REST
            </Text>
            <Text variant="displaySmall" color={colors.violetCharge}>
              {exercise.restSeconds}
              <Text variant="bodySmall" color={colors.textTertiary}>s</Text>
            </Text>
          </Card>
        </View>
      </Animated.View>

      {/* Instructions */}
      <Animated.View entering={FadeInDown.delay(400).springify()}>
        <SectionHeader title="How to Perform" />
        <Card>
          {[
            'Set up your position and grip as shown in the demo video above.',
            'Maintain a neutral spine throughout the movement.',
            `Perform ${exercise.sets} sets of ${exercise.reps} repetitions${exercise.weight ? ` at ${exercise.weight}kg` : ''}.`,
            `Rest ${exercise.restSeconds} seconds between each set.`,
            'Focus on controlled movement — 2 seconds up, 3 seconds down.',
          ].map((step, i) => (
            <View key={i} style={[styles.stepRow, i < 4 && styles.stepBorder]}>
              <View style={styles.stepNumber}>
                <Text variant="labelSmall" color={colors.electricBlue}>
                  {i + 1}
                </Text>
              </View>
              <Text variant="bodyMedium" color={colors.textSecondary} style={{ flex: 1 }}>
                {step}
              </Text>
            </View>
          ))}
        </Card>
      </Animated.View>

      {/* Notes */}
      {exercise.notes && (
        <Animated.View entering={FadeInDown.delay(500).springify()}>
          <SectionHeader title="Coach Notes" />
          <Card style={styles.noteCard}>
            <View style={styles.noteRow}>
              <Ionicons name="sparkles" size={18} color={colors.amberGlow} />
              <Text variant="bodyMedium" color={colors.textSecondary} style={{ flex: 1, marginLeft: spacing.md }}>
                {exercise.notes}
              </Text>
            </View>
          </Card>
        </Animated.View>
      )}

      {/* History */}
      <Animated.View entering={FadeInDown.delay(600).springify()}>
        <SectionHeader title="Recent History" />
        <Card>
          {[
            { date: 'Apr 09', sets: '4x8', weight: '80kg', note: 'Good form' },
            { date: 'Apr 05', sets: '4x8', weight: '80kg', note: '' },
            { date: 'Apr 02', sets: '4x7', weight: '77.5kg', note: 'Felt heavy' },
          ].map((log, i) => (
            <View key={i} style={[styles.historyRow, i < 2 && styles.historyBorder]}>
              <Text variant="bodySmall" color={colors.textTertiary} style={{ width: 50 }}>
                {log.date}
              </Text>
              <Text variant="bodyMedium" style={{ width: 60 }}>
                {log.sets}
              </Text>
              <Text variant="bodyMedium" color={colors.electricBlue} style={{ flex: 1 }}>
                {log.weight}
              </Text>
              {log.note && (
                <Text variant="caption" color={colors.textTertiary}>
                  {log.note}
                </Text>
              )}
            </View>
          ))}
        </Card>
      </Animated.View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginTop: spacing.lg,
  },
  backButton: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: colors.bgSecondary,
    alignItems: 'center', justifyContent: 'center',
  },
  demoCard: {
    height: 220, overflow: 'hidden', marginTop: spacing.xxl,
  },
  demoContent: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
  },
  playButton: {},
  playGradient: {
    width: 64, height: 64, borderRadius: 20,
    alignItems: 'center', justifyContent: 'center',
  },
  infoSection: { marginTop: spacing.xxl },
  chipRow: {
    flexDirection: 'row', gap: spacing.sm,
    marginTop: spacing.md, flexWrap: 'wrap',
  },
  prescriptionGrid: {
    flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm,
  },
  prescriptionCard: {
    width: '48%', alignItems: 'center',
    paddingVertical: spacing.xl, gap: spacing.sm,
  },
  stepRow: {
    flexDirection: 'row', alignItems: 'flex-start',
    paddingVertical: spacing.md, gap: spacing.md,
  },
  stepBorder: {
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  stepNumber: {
    width: 24, height: 24, borderRadius: 8,
    backgroundColor: `${colors.electricBlue}15`,
    alignItems: 'center', justifyContent: 'center',
  },
  noteCard: {
    borderWidth: 1, borderColor: `${colors.amberGlow}30`,
  },
  noteRow: { flexDirection: 'row', alignItems: 'flex-start' },
  historyRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: spacing.md,
  },
  historyBorder: {
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
});
