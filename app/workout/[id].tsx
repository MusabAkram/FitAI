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

export default function WorkoutDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const workout = mockWorkoutPlans.find((w) => w.id === id) ?? mockWorkoutPlans[0];

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </Pressable>
        <Pressable style={styles.moreButton}>
          <Ionicons name="ellipsis-horizontal" size={22} color={colors.textPrimary} />
        </Pressable>
      </View>

      {/* Workout Info */}
      <Animated.View entering={FadeInDown.delay(100).springify()}>
        <View style={styles.workoutInfo}>
          <View style={styles.aiTag}>
            <Ionicons name="sparkles" size={12} color={colors.electricBlue} />
            <Text variant="labelSmall" color={colors.electricBlue} style={{ textTransform: 'none', letterSpacing: 0, marginLeft: 4 }}>
              AI Generated
            </Text>
          </View>
          <Text variant="h1" style={{ marginTop: spacing.md }}>
            {workout.name}
          </Text>
          <Text variant="bodyLarge" color={colors.textSecondary}>
            {workout.description}
          </Text>
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="barbell" size={16} color={colors.textTertiary} />
              <Text variant="bodySmall" color={colors.textTertiary} style={{ marginLeft: 6 }}>
                {workout.exercises.length} exercises
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="time" size={16} color={colors.textTertiary} />
              <Text variant="bodySmall" color={colors.textTertiary} style={{ marginLeft: 6 }}>
                ~{workout.duration} min
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="trending-up" size={16} color={colors.textTertiary} />
              <Text variant="bodySmall" color={colors.textTertiary} style={{ marginLeft: 6 }}>
                {workout.difficulty}
              </Text>
            </View>
          </View>
          <View style={styles.chipRow}>
            {workout.muscleGroups.map((mg) => (
              <Chip key={mg} label={mg} selected />
            ))}
          </View>
        </View>
      </Animated.View>

      {/* Exercise List */}
      <SectionHeader title="Exercises" />
      {workout.exercises.map((exercise, index) => {
        const isCompleted = index < workout.completedExercises;
        return (
          <Animated.View
            key={exercise.id}
            entering={FadeInDown.delay(200 + index * 60).springify()}
          >
            <Card
              onPress={() => router.push(`/workout/exercise/${exercise.id}`)}
              style={isCompleted ? [styles.exerciseCard, styles.completedCard] : styles.exerciseCard}
            >
              <View style={styles.exerciseRow}>
                <View style={[styles.exerciseNumber, isCompleted && { backgroundColor: `${colors.success}20` }]}>
                  {isCompleted ? (
                    <Ionicons name="checkmark" size={16} color={colors.success} />
                  ) : (
                    <Text variant="labelSmall" color={colors.textTertiary} style={{ textTransform: 'none', letterSpacing: 0 }}>
                      {index + 1}
                    </Text>
                  )}
                </View>
                <View style={{ flex: 1, marginLeft: spacing.md }}>
                  <Text
                    variant="bodyLarge"
                    color={isCompleted ? colors.textSecondary : colors.textPrimary}
                    style={isCompleted ? { textDecorationLine: 'line-through' } : undefined}
                  >
                    {exercise.name}
                  </Text>
                  <Text variant="caption" color={colors.textTertiary}>
                    {exercise.sets} sets x {exercise.reps} reps
                    {exercise.weight ? ` · ${exercise.weight}kg` : ''}
                  </Text>
                  <View style={styles.exerciseChips}>
                    {exercise.muscleGroups.map((mg) => (
                      <View key={mg} style={styles.miniChip}>
                        <Text variant="overline" color={colors.textTertiary}>
                          {mg.toUpperCase()}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
                <View style={styles.equipmentBadge}>
                  <Text variant="overline" color={colors.electricBlue}>
                    {exercise.equipment.toUpperCase()}
                  </Text>
                </View>
              </View>
              {exercise.notes && (
                <View style={styles.noteRow}>
                  <Ionicons name="information-circle" size={14} color={colors.textTertiary} />
                  <Text variant="caption" color={colors.textTertiary} style={{ marginLeft: 6, flex: 1 }}>
                    {exercise.notes}
                  </Text>
                </View>
              )}
            </Card>
          </Animated.View>
        );
      })}

      {/* AI Adjustments Note */}
      <Animated.View entering={FadeInDown.delay(800).springify()}>
        <Card style={styles.aiNote}>
          <View style={styles.aiNoteHeader}>
            <Ionicons name="sparkles" size={18} color={colors.violetCharge} />
            <Text variant="bodyLarge" style={{ marginLeft: spacing.sm }}>
              AI Notes
            </Text>
          </View>
          <Text variant="bodySmall" color={colors.textSecondary} style={{ marginTop: spacing.sm }}>
            Based on your Week 12 check-in, rest periods have been increased for compound movements. Volume on triceps has been reduced due to reported shoulder tightness.
          </Text>
        </Card>
      </Animated.View>

      {/* Start Button */}
      <View style={styles.footer}>
        <Pressable
          style={styles.startButton}
          onPress={() => router.push('/workout/active')}
        >
          <LinearGradient
            colors={[...gradients.primaryCTA]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.startGradient}
          >
            <Ionicons name="play" size={20} color={colors.textPrimary} />
            <Text variant="labelLarge" style={{ marginLeft: spacing.sm }}>
              START WORKOUT
            </Text>
          </LinearGradient>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginTop: spacing.lg,
  },
  backButton: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: colors.bgSecondary,
    alignItems: 'center', justifyContent: 'center',
  },
  moreButton: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: colors.bgSecondary,
    alignItems: 'center', justifyContent: 'center',
  },
  workoutInfo: { marginTop: spacing.xxl },
  aiTag: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: `${colors.electricBlue}15`, borderRadius: 8,
    paddingHorizontal: spacing.sm, paddingVertical: spacing.xs,
    alignSelf: 'flex-start',
  },
  metaRow: {
    flexDirection: 'row', gap: spacing.xl, marginTop: spacing.lg,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center' },
  chipRow: {
    flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md,
    flexWrap: 'wrap',
  },
  exerciseCard: { marginBottom: spacing.sm },
  completedCard: { opacity: 0.6 },
  exerciseRow: { flexDirection: 'row', alignItems: 'flex-start' },
  exerciseNumber: {
    width: 32, height: 32, borderRadius: 10,
    backgroundColor: colors.bgTertiary,
    alignItems: 'center', justifyContent: 'center',
  },
  exerciseChips: {
    flexDirection: 'row', gap: spacing.xs, marginTop: spacing.xs,
  },
  miniChip: {
    paddingHorizontal: 6, paddingVertical: 1,
    backgroundColor: colors.bgTertiary, borderRadius: 4,
  },
  equipmentBadge: {
    backgroundColor: `${colors.electricBlue}15`, borderRadius: 6,
    paddingHorizontal: 8, paddingVertical: 4,
  },
  noteRow: {
    flexDirection: 'row', alignItems: 'flex-start',
    marginTop: spacing.md, paddingTop: spacing.md,
    borderTopWidth: 1, borderTopColor: colors.border,
  },
  aiNote: {
    borderWidth: 1, borderColor: `${colors.violetCharge}30`,
    marginTop: spacing.xxl,
  },
  aiNoteHeader: { flexDirection: 'row', alignItems: 'center' },
  footer: { marginTop: spacing.xxl },
  startButton: { width: '100%' },
  startGradient: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: spacing.lg, borderRadius: layout.buttonRadius,
  },
});
