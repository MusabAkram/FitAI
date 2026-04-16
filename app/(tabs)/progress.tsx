import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Text,
  Card,
  ProgressBar,
  ScreenContainer,
  SectionHeader,
  Chip,
} from '@/components/design-system';
import { colors, spacing, gradients, layout } from '@/constants/theme';
import {
  mockVolumeProgress,
  mockWeightProgress,
  mockPersonalRecords,
  muscleBalanceData,
  mockWeeklyCheckIns,
} from '@/data/mockData';

export default function ProgressScreen() {
  return (
    <ScreenContainer>
      <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
        <Text variant="h1">Progress</Text>
        <Pressable style={styles.exportButton}>
          <Ionicons name="share-outline" size={20} color={colors.textSecondary} />
        </Pressable>
      </Animated.View>

      {/* Time Filters */}
      <Animated.View entering={FadeInDown.delay(150).springify()}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {['Weekly', 'Monthly', 'Yearly', 'All Time'].map((f, i) => (
            <Chip key={f} label={f} selected={i === 0} />
          ))}
        </ScrollView>
      </Animated.View>

      {/* Volume Chart */}
      <Animated.View entering={FadeInDown.delay(200).springify()}>
        <Card style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <View>
              <Text variant="overline" color={colors.textTertiary}>
                TOTAL VOLUME
              </Text>
              <View style={styles.chartValueRow}>
                <Text variant="h1">48,200</Text>
                <Text variant="bodySmall" color={colors.textTertiary} style={{ marginLeft: spacing.sm }}>
                  kg
                </Text>
              </View>
            </View>
            <View style={styles.trendBadge}>
              <Ionicons name="arrow-up" size={12} color={colors.success} />
              <Text variant="labelSmall" color={colors.success} style={{ textTransform: 'none', letterSpacing: 0 }}>
                +12%
              </Text>
            </View>
          </View>
          {/* Mini bar chart */}
          <View style={styles.barChart}>
            {mockVolumeProgress.map((d, i) => {
              const maxVal = Math.max(...mockVolumeProgress.map((p) => p.value));
              const pct = (d.value / maxVal) * 100;
              return (
                <View key={i} style={styles.barColumn}>
                  <View style={styles.barWrapper}>
                    <LinearGradient
                      colors={[...gradients.energyBurst]}
                      style={[styles.bar, { height: `${pct}%` }]}
                      start={{ x: 0, y: 1 }}
                      end={{ x: 0, y: 0 }}
                    />
                  </View>
                  <Text variant="overline" color={colors.textTertiary} style={{ marginTop: 4 }}>
                    {d.date}
                  </Text>
                </View>
              );
            })}
          </View>
        </Card>
      </Animated.View>

      {/* Estimated 1RM */}
      <Animated.View entering={FadeInDown.delay(300).springify()}>
        <SectionHeader title="Estimated 1RM" />
        <Card>
          {mockPersonalRecords.map((pr, i) => (
            <View key={pr.exercise} style={[styles.prRow, i < mockPersonalRecords.length - 1 && styles.prBorder]}>
              <View style={{ flex: 1 }}>
                <Text variant="bodyLarge">{pr.exercise}</Text>
                <View style={styles.prMeta}>
                  <Text variant="h3" color={colors.electricBlue}>
                    {pr.weight}kg
                  </Text>
                  <View style={styles.prChange}>
                    <Ionicons name="arrow-up" size={10} color={colors.success} />
                    <Text variant="caption" color={colors.success}>
                      +{pr.weight - pr.previous}kg
                    </Text>
                  </View>
                </View>
              </View>
              <View style={{ flex: 1 }}>
                <ProgressBar
                  progress={(pr.weight / 200) * 100}
                  height={6}
                  gradient={gradients.primaryCTA}
                />
              </View>
            </View>
          ))}
        </Card>
      </Animated.View>

      {/* Muscle Balance */}
      <Animated.View entering={FadeInDown.delay(400).springify()}>
        <SectionHeader title="Muscle Balance" />
        <Card>
          {muscleBalanceData.map((m) => (
            <View key={m.muscle} style={styles.muscleRow}>
              <Text variant="bodyMedium" style={styles.muscleName}>
                {m.muscle}
              </Text>
              <View style={styles.muscleBar}>
                <ProgressBar
                  progress={m.percentage}
                  height={8}
                  gradient={m.percentage < 60 ? gradients.intensityHeat : gradients.energyBurst}
                />
              </View>
              <Text
                variant="labelSmall"
                color={m.percentage < 60 ? colors.amberGlow : colors.textSecondary}
                style={{ width: 40, textAlign: 'right', textTransform: 'none', letterSpacing: 0 }}
              >
                {m.percentage}%
              </Text>
            </View>
          ))}
        </Card>
      </Animated.View>

      {/* Body Weight Trend */}
      <Animated.View entering={FadeInDown.delay(500).springify()}>
        <SectionHeader title="Body Weight" />
        <Card style={styles.weightCard}>
          <View style={styles.weightHeader}>
            <View>
              <Text variant="h2">82.0 <Text variant="bodySmall" color={colors.textTertiary}>kg</Text></Text>
              <Text variant="caption" color={colors.success}>
                -3.0 kg from start
              </Text>
            </View>
          </View>
          <View style={styles.weightChart}>
            {mockWeightProgress.map((d, i) => (
              <View key={i} style={styles.weightDot}>
                <View
                  style={[
                    styles.dot,
                    { bottom: ((d.value - 80) / 6) * 60 },
                    i === mockWeightProgress.length - 1 && { backgroundColor: colors.limePulse, width: 8, height: 8, borderRadius: 4 },
                  ]}
                />
                {i % 3 === 0 && (
                  <Text variant="overline" color={colors.textTertiary} style={{ marginTop: 68 }}>
                    {d.date}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </Card>
      </Animated.View>

      {/* Weekly Check-in CTA */}
      <Animated.View entering={FadeInDown.delay(600).springify()}>
        <Card
          onPress={() => router.push('/check-in')}
          style={styles.checkinCard}
        >
          <LinearGradient
            colors={['rgba(45, 122, 255, 0.1)', 'rgba(139, 92, 246, 0.05)']}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <Ionicons name="chatbubble-ellipses" size={24} color={colors.electricBlue} />
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Text variant="bodyLarge">Weekly Check-in</Text>
            <Text variant="caption" color={colors.textSecondary}>
              Tell the AI how your week went so it can adjust your plan
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
        </Card>
      </Animated.View>

      {/* Past Check-ins */}
      <Animated.View entering={FadeInDown.delay(700).springify()}>
        <SectionHeader title="Recent Check-ins" />
        {mockWeeklyCheckIns.map((ci) => (
          <Card key={ci.id} style={styles.pastCheckin}>
            <View style={styles.checkinRow}>
              <View>
                <Text variant="bodyLarge">Week {ci.weekNumber}</Text>
                <Text variant="caption" color={colors.textTertiary}>{ci.date}</Text>
              </View>
              <View style={styles.checkinStats}>
                <View style={styles.checkinStat}>
                  <Text variant="overline" color={colors.textTertiary}>WEIGHT</Text>
                  <Text variant="bodyMedium">{ci.weight}kg</Text>
                </View>
                <View style={styles.checkinStat}>
                  <Text variant="overline" color={colors.textTertiary}>ENERGY</Text>
                  <Text variant="bodyMedium">{ci.energyLevel}/10</Text>
                </View>
                <View style={styles.checkinStat}>
                  <Text variant="overline" color={colors.textTertiary}>ADHERENCE</Text>
                  <Text variant="bodyMedium" color={ci.adherence >= 90 ? colors.success : colors.amberGlow}>
                    {ci.adherence}%
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        ))}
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
  exportButton: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: colors.bgSecondary,
    alignItems: 'center', justifyContent: 'center',
  },
  chipRow: { gap: spacing.sm, marginBottom: spacing.lg },
  chartCard: { padding: spacing.xl },
  chartHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: spacing.xl,
  },
  chartValueRow: {
    flexDirection: 'row', alignItems: 'baseline', marginTop: 4,
  },
  trendBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: `${colors.success}15`, borderRadius: 6,
    paddingHorizontal: 8, paddingVertical: 4,
  },
  barChart: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-end', height: 80,
  },
  barColumn: { flex: 1, alignItems: 'center' },
  barWrapper: {
    width: 24, height: 60, justifyContent: 'flex-end',
    borderRadius: 4, overflow: 'hidden',
  },
  bar: { width: '100%', borderRadius: 4 },
  prRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: spacing.md, gap: spacing.lg,
  },
  prBorder: {
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  prMeta: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    marginTop: 2,
  },
  prChange: {
    flexDirection: 'row', alignItems: 'center', gap: 2,
  },
  muscleRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  muscleName: { width: 80 },
  muscleBar: { flex: 1, marginHorizontal: spacing.md },
  weightCard: { padding: spacing.xl },
  weightHeader: { marginBottom: spacing.lg },
  weightChart: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-end', height: 80,
  },
  weightDot: { alignItems: 'center' },
  dot: {
    width: 6, height: 6, borderRadius: 3,
    backgroundColor: colors.textTertiary,
    position: 'absolute',
  },
  checkinCard: {
    flexDirection: 'row', alignItems: 'center',
    marginTop: spacing.xxl, overflow: 'hidden',
  },
  pastCheckin: { marginBottom: spacing.sm },
  checkinRow: { gap: spacing.md },
  checkinStats: {
    flexDirection: 'row', gap: spacing.xl,
  },
  checkinStat: { gap: 2 },
});
