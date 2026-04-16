import { View, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  Text,
  Card,
  StatCard,
  ProgressRing,
  ProgressBar,
  ScreenContainer,
  SectionHeader,
} from '@/components/design-system';
import { colors, spacing, gradients, layout } from '@/constants/theme';
import { mockUser, mockHealthMetrics, mockWeeklyActivity, mockWorkoutPlans, mockRecentWorkouts } from '@/data/mockData';

export default function HomeScreen() {
  const todayWorkout = mockWorkoutPlans[0];
  const completionPct = (todayWorkout.completedExercises / todayWorkout.exercises.length) * 100;

  return (
    <ScreenContainer>
      {/* Greeting */}
      <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.greeting}>
        <View style={{ flex: 1 }}>
          <Text variant="bodyMedium" color={colors.textTertiary}>
            Good evening,
          </Text>
          <Text variant="h1">{mockUser.name}</Text>
        </View>
        <Pressable style={styles.avatar}>
          <LinearGradient
            colors={[...gradients.primaryCTA]}
            style={styles.avatarGradient}
          >
            <Text variant="h3">A</Text>
          </LinearGradient>
        </Pressable>
      </Animated.View>

      {/* Readiness Score */}
      <Animated.View entering={FadeInDown.delay(200).springify()}>
        <Card style={styles.readinessCard}>
          <View style={styles.readinessContent}>
            <ProgressRing
              progress={mockHealthMetrics.readinessScore}
              size={100}
              strokeWidth={8}
              color={colors.limePulse}
              label="Readiness"
            />
            <View style={styles.readinessStats}>
              <View style={styles.readinessStat}>
                <Text variant="overline" color={colors.textTertiary}>
                  HEART RATE
                </Text>
                <Text variant="h3" color={colors.coralBurn}>
                  {mockHealthMetrics.heartRate} <Text variant="caption" color={colors.textTertiary}>bpm</Text>
                </Text>
              </View>
              <View style={styles.readinessStat}>
                <Text variant="overline" color={colors.textTertiary}>
                  HRV
                </Text>
                <Text variant="h3" color={colors.violetCharge}>
                  {mockHealthMetrics.hrv} <Text variant="caption" color={colors.textTertiary}>ms</Text>
                </Text>
              </View>
              <View style={styles.readinessStat}>
                <Text variant="overline" color={colors.textTertiary}>
                  SLEEP
                </Text>
                <Text variant="h3" color={colors.electricBlue}>
                  {mockHealthMetrics.sleepHours} <Text variant="caption" color={colors.textTertiary}>hrs</Text>
                </Text>
              </View>
            </View>
          </View>
        </Card>
      </Animated.View>

      {/* Quick Stats */}
      <Animated.View entering={FadeInDown.delay(300).springify()} style={styles.statsRow}>
        <StatCard
          icon="flame"
          iconColor={colors.coralBurn}
          value={String(mockHealthMetrics.caloriesBurned)}
          label="kcal"
          compact
        />
        <View style={{ width: spacing.md }} />
        <StatCard
          icon="time"
          iconColor={colors.electricBlue}
          value={`${mockHealthMetrics.activeMinutes}m`}
          label="active"
          compact
        />
        <View style={{ width: spacing.md }} />
        <StatCard
          icon="footsteps"
          iconColor={colors.cyanFlow}
          value={mockHealthMetrics.steps.toLocaleString()}
          label="steps"
          compact
        />
      </Animated.View>

      {/* Today's Workout */}
      <Animated.View entering={FadeInDown.delay(400).springify()}>
        <SectionHeader title="Today's Workout" actionText="See All" onAction={() => router.push('/(tabs)/workouts')} />
        <Card
          onPress={() => router.push(`/workout/${todayWorkout.id}`)}
          style={styles.workoutCard}
        >
          <View style={styles.workoutBadge}>
            <Ionicons name="sparkles" size={12} color={colors.electricBlue} />
            <Text variant="labelSmall" color={colors.electricBlue} style={{ textTransform: 'none', letterSpacing: 0, marginLeft: 4 }}>
              AI Generated
            </Text>
          </View>
          <Text variant="h2" style={styles.workoutTitle}>
            {todayWorkout.name}
          </Text>
          <Text variant="bodyMedium" color={colors.textSecondary}>
            {todayWorkout.description}
          </Text>
          <View style={styles.workoutMeta}>
            <View style={styles.metaItem}>
              <Ionicons name="barbell" size={14} color={colors.textTertiary} />
              <Text variant="caption" color={colors.textTertiary} style={{ marginLeft: 4 }}>
                {todayWorkout.exercises.length} exercises
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="time" size={14} color={colors.textTertiary} />
              <Text variant="caption" color={colors.textTertiary} style={{ marginLeft: 4 }}>
                ~{todayWorkout.duration} min
              </Text>
            </View>
          </View>
          <View style={styles.workoutProgress}>
            <ProgressBar progress={completionPct} height={4} />
            <Text variant="caption" color={colors.textTertiary} style={{ marginTop: spacing.xs }}>
              {todayWorkout.completedExercises}/{todayWorkout.exercises.length} completed
            </Text>
          </View>
          <Pressable
            style={styles.startButton}
            onPress={() => router.push(`/workout/active`)}
          >
            <LinearGradient
              colors={[...gradients.primaryCTA]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.startButtonGradient}
            >
              <Ionicons name="play" size={16} color={colors.textPrimary} />
              <Text variant="labelMedium" style={{ marginLeft: spacing.sm }}>
                CONTINUE WORKOUT
              </Text>
            </LinearGradient>
          </Pressable>
        </Card>
      </Animated.View>

      {/* Weekly Activity */}
      <Animated.View entering={FadeInDown.delay(500).springify()}>
        <SectionHeader title="Weekly Activity" />
        <Card>
          <View style={styles.weekRow}>
            {mockWeeklyActivity.map((day, i) => (
              <View key={i} style={styles.dayColumn}>
                <View
                  style={[
                    styles.dayBar,
                    day.hasWorkout && { backgroundColor: colors.limePulse, height: day.duration ? day.duration * 0.7 : 20 },
                  ]}
                />
                <Text
                  variant="caption"
                  color={day.hasWorkout ? colors.textPrimary : colors.textTertiary}
                  style={{ marginTop: spacing.sm }}
                >
                  {day.shortDay}
                </Text>
              </View>
            ))}
          </View>
          <View style={styles.streakRow}>
            <Ionicons name="flame" size={16} color={colors.amberGlow} />
            <Text variant="bodySmall" color={colors.amberGlow} style={{ marginLeft: spacing.xs }}>
              {mockUser.streakDays}-day streak
            </Text>
          </View>
        </Card>
      </Animated.View>

      {/* Recent Workouts */}
      <Animated.View entering={FadeInDown.delay(600).springify()}>
        <SectionHeader
          title="Recent Workouts"
          actionText="See All"
          onAction={() => router.push('/(tabs)/progress')}
        />
        {mockRecentWorkouts.map((workout) => (
          <Card key={workout.id} style={styles.recentCard}>
            <View style={styles.recentRow}>
              <View style={styles.recentIcon}>
                <Ionicons name="barbell" size={18} color={colors.electricBlue} />
              </View>
              <View style={{ flex: 1 }}>
                <Text variant="bodyLarge">{workout.name}</Text>
                <Text variant="caption" color={colors.textTertiary}>
                  {workout.date} · {workout.duration} min
                </Text>
              </View>
              <Text variant="bodySmall" color={colors.textTertiary}>
                {(workout.totalVolume / 1000).toFixed(1)}k kg
              </Text>
            </View>
          </Card>
        ))}
      </Animated.View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  greeting: {
    flexDirection: 'row', alignItems: 'center',
    marginTop: spacing.lg, marginBottom: spacing.xxl,
  },
  avatar: { marginLeft: spacing.lg },
  avatarGradient: {
    width: 48, height: 48, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
  },
  readinessCard: { padding: spacing.xl },
  readinessContent: { flexDirection: 'row', alignItems: 'center' },
  readinessStats: { flex: 1, marginLeft: spacing.xxl, gap: spacing.md },
  readinessStat: { gap: 2 },
  statsRow: { flexDirection: 'row', marginTop: spacing.lg },
  workoutCard: { gap: spacing.md },
  workoutBadge: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: `${colors.electricBlue}15`, borderRadius: 8,
    paddingHorizontal: spacing.sm, paddingVertical: spacing.xs,
    alignSelf: 'flex-start',
  },
  workoutTitle: { marginTop: spacing.xs },
  workoutMeta: { flexDirection: 'row', gap: spacing.lg },
  metaItem: { flexDirection: 'row', alignItems: 'center' },
  workoutProgress: { marginTop: spacing.sm },
  startButton: { marginTop: spacing.md },
  startButtonGradient: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: spacing.md, borderRadius: layout.buttonRadius,
  },
  weekRow: {
    flexDirection: 'row', justifyContent: 'space-around',
    alignItems: 'flex-end', height: 60, marginBottom: spacing.md,
  },
  dayColumn: { alignItems: 'center' },
  dayBar: {
    width: 28, height: 8, borderRadius: 4, backgroundColor: colors.bgTertiary,
  },
  streakRow: {
    flexDirection: 'row', alignItems: 'center',
    borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.md,
  },
  recentCard: { marginBottom: spacing.sm },
  recentRow: { flexDirection: 'row', alignItems: 'center' },
  recentIcon: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: `${colors.electricBlue}15`,
    alignItems: 'center', justifyContent: 'center', marginRight: spacing.md,
  },
});
