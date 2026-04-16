import { View, StyleSheet, Pressable, TextInput } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useState, useEffect } from 'react';
import {
  Text,
  Card,
  ProgressRing,
  ScreenContainer,
} from '@/components/design-system';
import { colors, spacing, gradients, layout } from '@/constants/theme';
import { mockWorkoutPlans } from '@/data/mockData';

export default function ActiveWorkoutScreen() {
  const workout = mockWorkoutPlans[0];
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(1935); // 32:15
  const [restTimer, setRestTimer] = useState(0);
  const [showRest, setShowRest] = useState(false);
  const [completedSets, setCompletedSets] = useState<Record<string, boolean[]>>({});

  const currentExercise = workout.exercises[currentExerciseIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!showRest || restTimer <= 0) return;
    const interval = setInterval(() => {
      setRestTimer((t) => {
        if (t <= 1) {
          setShowRest(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [showRest, restTimer]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const toggleSet = (setIndex: number) => {
    const key = currentExercise.id;
    const current = completedSets[key] ?? Array(currentExercise.sets).fill(false);
    const updated = [...current];
    updated[setIndex] = !updated[setIndex];
    setCompletedSets({ ...completedSets, [key]: updated });

    if (!current[setIndex]) {
      setRestTimer(currentExercise.restSeconds);
      setShowRest(true);
    }
  };

  const sets = completedSets[currentExercise?.id] ?? Array(currentExercise?.sets ?? 0).fill(false);
  const nextExercise = workout.exercises[currentExerciseIndex + 1];

  return (
    <ScreenContainer scrollable edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="close" size={22} color={colors.textPrimary} />
        </Pressable>
        <View style={styles.timerContainer}>
          <Ionicons name="time" size={14} color={colors.electricBlue} />
          <Text variant="h3" color={colors.electricBlue} style={styles.timer}>
            {formatTime(elapsedSeconds)}
          </Text>
        </View>
        <Pressable style={[styles.headerButton, { backgroundColor: `${colors.coralBurn}20` }]}>
          <Text variant="labelSmall" color={colors.coralBurn} style={{ textTransform: 'none', letterSpacing: 0 }}>
            End
          </Text>
        </Pressable>
      </View>

      {/* Workout Title */}
      <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.titleSection}>
        <Text variant="h1">{workout.name}</Text>
        <Text variant="bodySmall" color={colors.textTertiary}>
          Exercise {currentExerciseIndex + 1} of {workout.exercises.length}
        </Text>
      </Animated.View>

      {/* Current Exercise */}
      <Animated.View entering={FadeInDown.delay(200).springify()}>
        <Card style={styles.exerciseCard}>
          <View style={styles.exerciseHeader}>
            <View style={{ flex: 1 }}>
              <Text variant="h2">{currentExercise.name}</Text>
              <Text variant="bodySmall" color={colors.textTertiary}>
                {currentExercise.equipment} · {currentExercise.muscleGroups.join(', ')}
              </Text>
            </View>
            <Pressable
              onPress={() => router.push(`/workout/exercise/${currentExercise.id}`)}
              style={styles.demoButton}
            >
              <Ionicons name="videocam" size={18} color={colors.electricBlue} />
              <Text variant="labelSmall" color={colors.electricBlue} style={{ textTransform: 'none', letterSpacing: 0, marginLeft: 4 }}>
                Demo
              </Text>
            </Pressable>
          </View>

          {/* Set Tracking Table */}
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text variant="overline" color={colors.textTertiary} style={{ width: 40 }}>
                SET
              </Text>
              <Text variant="overline" color={colors.textTertiary} style={{ width: 80 }}>
                PREV
              </Text>
              <Text variant="overline" color={colors.textTertiary} style={{ flex: 1, textAlign: 'center' }}>
                KG
              </Text>
              <Text variant="overline" color={colors.textTertiary} style={{ flex: 1, textAlign: 'center' }}>
                REPS
              </Text>
              <Text variant="overline" color={colors.textTertiary} style={{ width: 40, textAlign: 'center' }}>
                DONE
              </Text>
            </View>

            {Array.from({ length: currentExercise.sets }).map((_, i) => (
              <View key={i} style={[styles.setRow, sets[i] && styles.completedSetRow]}>
                <Text variant="bodyMedium" color={colors.textTertiary} style={{ width: 40 }}>
                  {i + 1}
                </Text>
                <Text variant="bodySmall" color={colors.textTertiary} style={{ width: 80 }}>
                  {currentExercise.weight}x{currentExercise.reps}
                </Text>
                <View style={[styles.inputCell, { flex: 1 }]}>
                  <TextInput
                    style={styles.setInput}
                    keyboardType="numeric"
                    defaultValue={String(currentExercise.weight ?? '')}
                    placeholderTextColor={colors.textTertiary}
                  />
                </View>
                <View style={[styles.inputCell, { flex: 1 }]}>
                  <TextInput
                    style={styles.setInput}
                    keyboardType="numeric"
                    defaultValue={String(currentExercise.reps)}
                    placeholderTextColor={colors.textTertiary}
                  />
                </View>
                <Pressable
                  onPress={() => toggleSet(i)}
                  style={[styles.checkButton, sets[i] && styles.checkedButton]}
                >
                  <Ionicons
                    name={sets[i] ? 'checkmark' : 'checkmark'}
                    size={16}
                    color={sets[i] ? colors.textPrimary : colors.textTertiary}
                  />
                </Pressable>
              </View>
            ))}
          </View>

          <Pressable style={styles.addSetButton}>
            <Ionicons name="add" size={18} color={colors.electricBlue} />
            <Text variant="bodySmall" color={colors.electricBlue} style={{ marginLeft: 4 }}>
              Add Set
            </Text>
          </Pressable>
        </Card>
      </Animated.View>

      {/* Rest Timer */}
      {showRest && (
        <Animated.View entering={FadeInDown.delay(100).springify()}>
          <Card style={styles.restCard}>
            <Text variant="overline" color={colors.textTertiary} align="center">
              REST TIMER
            </Text>
            <ProgressRing
              progress={(restTimer / currentExercise.restSeconds) * 100}
              size={100}
              strokeWidth={6}
              color={colors.electricBlue}
              valueText={formatTime(restTimer)}
              label=""
            />
            <View style={styles.restActions}>
              <Pressable
                onPress={() => setShowRest(false)}
                style={styles.restActionBtn}
              >
                <Text variant="labelMedium" color={colors.electricBlue}>
                  SKIP
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setRestTimer((t) => t + 30)}
                style={styles.restActionBtn}
              >
                <Text variant="labelMedium" color={colors.textSecondary}>
                  +30s
                </Text>
              </Pressable>
            </View>
          </Card>
        </Animated.View>
      )}

      {/* Exercise Navigation */}
      <View style={styles.navigation}>
        <Pressable
          onPress={() => setCurrentExerciseIndex((i) => Math.max(0, i - 1))}
          disabled={currentExerciseIndex === 0}
          style={[styles.navButton, currentExerciseIndex === 0 && { opacity: 0.3 }]}
        >
          <Ionicons name="chevron-back" size={20} color={colors.textPrimary} />
          <Text variant="bodySmall">Previous</Text>
        </Pressable>

        {nextExercise ? (
          <Pressable
            onPress={() => setCurrentExerciseIndex((i) => Math.min(workout.exercises.length - 1, i + 1))}
            style={styles.navButton}
          >
            <Text variant="bodySmall">Next: {nextExercise.name.split(' ')[0]}</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textPrimary} />
          </Pressable>
        ) : (
          <Pressable style={styles.finishButton}>
            <LinearGradient
              colors={[...gradients.energyBurst]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.finishGradient}
            >
              <Ionicons name="checkmark-circle" size={18} color={colors.bgPrimary} />
              <Text variant="labelMedium" color={colors.bgPrimary} style={{ marginLeft: 6 }}>
                FINISH
              </Text>
            </LinearGradient>
          </Pressable>
        )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginTop: spacing.lg,
  },
  headerButton: {
    paddingHorizontal: spacing.lg, paddingVertical: spacing.sm,
    borderRadius: 12, backgroundColor: colors.bgSecondary,
    alignItems: 'center', justifyContent: 'center',
  },
  timerContainer: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: `${colors.electricBlue}15`, borderRadius: 10,
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
  },
  timer: { marginLeft: 6, fontVariant: ['tabular-nums'] },
  titleSection: { marginTop: spacing.xxl, marginBottom: spacing.lg },
  exerciseCard: { padding: spacing.xl },
  exerciseHeader: {
    flexDirection: 'row', alignItems: 'flex-start',
    marginBottom: spacing.xl,
  },
  demoButton: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: `${colors.electricBlue}15`, borderRadius: 8,
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
  },
  table: { gap: spacing.xs },
  tableHeader: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: spacing.sm, borderBottomWidth: 1,
    borderBottomColor: colors.border, marginBottom: spacing.sm,
  },
  setRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: spacing.sm, gap: spacing.sm,
  },
  completedSetRow: { opacity: 0.5 },
  inputCell: { marginHorizontal: 4 },
  setInput: {
    backgroundColor: colors.bgTertiary, borderRadius: 8,
    paddingHorizontal: spacing.sm, paddingVertical: spacing.sm,
    color: colors.textPrimary, textAlign: 'center',
    fontSize: 14,
  },
  checkButton: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: colors.bgTertiary,
    alignItems: 'center', justifyContent: 'center',
  },
  checkedButton: { backgroundColor: colors.success },
  addSetButton: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', marginTop: spacing.md,
    paddingVertical: spacing.sm,
  },
  restCard: {
    alignItems: 'center', padding: spacing.xl,
    marginTop: spacing.lg, gap: spacing.lg,
  },
  restActions: { flexDirection: 'row', gap: spacing.xl },
  restActionBtn: { paddingVertical: spacing.sm, paddingHorizontal: spacing.lg },
  navigation: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginTop: spacing.xxl,
  },
  navButton: {
    flexDirection: 'row', alignItems: 'center',
    gap: spacing.xs, paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg, backgroundColor: colors.bgSecondary,
    borderRadius: layout.buttonRadius,
  },
  finishButton: {},
  finishGradient: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: spacing.md, paddingHorizontal: spacing.xl,
    borderRadius: layout.buttonRadius,
  },
});
