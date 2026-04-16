import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Text,
  Card,
  Chip,
  ScreenContainer,
  ProgressBar,
} from '@/components/design-system';
import { colors, spacing, gradients, layout } from '@/constants/theme';
import { mockWorkoutPlans } from '@/data/mockData';

const DAYS = ['All', 'Push', 'Pull', 'Legs', 'Custom'];

export default function WorkoutsScreen() {
  return (
    <ScreenContainer>
      <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
        <Text variant="h1">Workouts</Text>
        <View style={styles.headerBadge}>
          <Ionicons name="sparkles" size={14} color={colors.electricBlue} />
          <Text variant="caption" color={colors.electricBlue} style={{ marginLeft: 4 }}>
            AI Powered
          </Text>
        </View>
      </Animated.View>

      {/* Program Overview */}
      <Animated.View entering={FadeInDown.delay(200).springify()}>
        <Card style={styles.programCard}>
          <LinearGradient
            colors={['rgba(45, 122, 255, 0.1)', 'rgba(139, 92, 246, 0.05)']}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <View style={styles.programHeader}>
            <View>
              <Text variant="overline" color={colors.electricBlue}>
                CURRENT PROGRAM
              </Text>
              <Text variant="h2" style={{ marginTop: spacing.xs }}>
                Push / Pull / Legs
              </Text>
              <Text variant="bodySmall" color={colors.textSecondary}>
                6 days/week · Intermediate
              </Text>
            </View>
            <View style={styles.programWeek}>
              <Text variant="displaySmall" color={colors.electricBlue}>
                W12
              </Text>
              <Text variant="caption" color={colors.textTertiary}>
                week
              </Text>
            </View>
          </View>
          <View style={styles.programProgress}>
            <ProgressBar progress={65} height={4} />
            <Text variant="caption" color={colors.textTertiary} style={{ marginTop: spacing.xs }}>
              Week 12 of 16 — Hypertrophy Phase
            </Text>
          </View>
        </Card>
      </Animated.View>

      {/* Filter Chips */}
      <Animated.View entering={FadeInDown.delay(300).springify()}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {DAYS.map((day, i) => (
            <Chip key={day} label={day} selected={i === 0} />
          ))}
        </ScrollView>
      </Animated.View>

      {/* Workout List */}
      <Animated.View entering={FadeInDown.delay(400).springify()} style={styles.workoutList}>
        <Text variant="h3" style={styles.sectionTitle}>
          This Week's Schedule
        </Text>

        {mockWorkoutPlans.map((plan, index) => {
          const isToday = index === 0;
          const isPast = index > 3;

          return (
            <Card
              key={plan.id}
              onPress={() => router.push(`/workout/${plan.id}`)}
              style={isToday ? [styles.workoutCard, styles.todayCard] : styles.workoutCard}
            >
              <View style={styles.workoutRow}>
                <View style={[styles.dayIndicator, isToday && { backgroundColor: colors.electricBlue }]}>
                  <Text variant="labelSmall" color={isToday ? colors.textPrimary : colors.textTertiary} style={{ textTransform: 'none', letterSpacing: 0 }}>
                    {plan.day.slice(0, 3)}
                  </Text>
                </View>
                <View style={{ flex: 1, marginLeft: spacing.md }}>
                  <View style={styles.workoutNameRow}>
                    <Text variant="bodyLarge">{plan.name}</Text>
                    {isToday && (
                      <View style={styles.todayBadge}>
                        <Text variant="overline" color={colors.limePulse}>
                          TODAY
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text variant="caption" color={colors.textTertiary}>
                    {plan.description}
                  </Text>
                  <View style={styles.workoutMeta}>
                    <Text variant="caption" color={colors.textTertiary}>
                      {plan.exercises.length} exercises · {plan.duration} min
                    </Text>
                    {plan.completedExercises > 0 && (
                      <Text variant="caption" color={colors.limePulse}>
                        {plan.completedExercises}/{plan.exercises.length} done
                      </Text>
                    )}
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
              </View>
              {isToday && plan.completedExercises > 0 && (
                <ProgressBar
                  progress={(plan.completedExercises / plan.exercises.length) * 100}
                  height={3}
                />
              )}
            </Card>
          );
        })}
      </Animated.View>

      {/* AI Suggestion */}
      <Animated.View entering={FadeInDown.delay(500).springify()}>
        <Card style={styles.aiCard}>
          <View style={styles.aiHeader}>
            <Ionicons name="sparkles" size={20} color={colors.amberGlow} />
            <Text variant="bodyLarge" style={{ marginLeft: spacing.sm, flex: 1 }}>
              AI Recommendation
            </Text>
          </View>
          <Text variant="bodyMedium" color={colors.textSecondary} style={{ marginTop: spacing.sm }}>
            Based on your Week 11 check-in, I've adjusted your leg volume down 10% and added extra recovery time between heavy sets. Your shoulder tightness suggests we swap overhead press for landmine press this week.
          </Text>
          <Pressable style={styles.aiAction}>
            <Text variant="labelMedium" color={colors.electricBlue}>
              VIEW CHANGES
            </Text>
          </Pressable>
        </Card>
      </Animated.View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.lg, marginBottom: spacing.xxl,
  },
  headerBadge: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: `${colors.electricBlue}15`,
    borderRadius: 8, paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  programCard: {
    padding: spacing.xl, overflow: 'hidden',
  },
  programHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  programWeek: { alignItems: 'center' },
  programProgress: { marginTop: spacing.xl },
  chipRow: {
    paddingVertical: spacing.lg, gap: spacing.sm,
  },
  workoutList: { marginTop: spacing.sm },
  sectionTitle: { marginBottom: spacing.lg },
  workoutCard: {
    marginBottom: spacing.sm, gap: spacing.md,
  },
  todayCard: {
    borderWidth: 1, borderColor: `${colors.electricBlue}40`,
  },
  workoutRow: {
    flexDirection: 'row', alignItems: 'center',
  },
  dayIndicator: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: colors.bgTertiary,
    alignItems: 'center', justifyContent: 'center',
  },
  workoutNameRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
  },
  todayBadge: {
    backgroundColor: `${colors.limePulse}20`,
    borderRadius: 4, paddingHorizontal: 6, paddingVertical: 1,
  },
  workoutMeta: {
    flexDirection: 'row', gap: spacing.md, marginTop: 2,
  },
  aiCard: {
    marginTop: spacing.xxl,
    borderWidth: 1, borderColor: `${colors.amberGlow}30`,
  },
  aiHeader: {
    flexDirection: 'row', alignItems: 'center',
  },
  aiAction: {
    marginTop: spacing.md, paddingVertical: spacing.sm,
  },
});
