import { View, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Text,
  Card,
  Button,
  ScreenContainer,
  SectionHeader,
} from '@/components/design-system';
import { colors, spacing, gradients, layout } from '@/constants/theme';
import { mockGyms } from '@/data/mockData';

export default function GymManagementScreen() {
  return (
    <ScreenContainer>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </Pressable>
        <Text variant="h3">My Gyms</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Info Card */}
      <Animated.View entering={FadeInDown.delay(100).springify()}>
        <Card style={styles.infoCard}>
          <LinearGradient
            colors={['rgba(45, 122, 255, 0.08)', 'rgba(180, 255, 57, 0.04)']}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <View style={styles.infoIcon}>
            <Ionicons name="swap-horizontal" size={24} color={colors.electricBlue} />
          </View>
          <Text variant="bodyLarge" align="center" style={{ marginTop: spacing.md }}>
            Switch Gyms Seamlessly
          </Text>
          <Text variant="bodySmall" color={colors.textSecondary} align="center" style={{ marginTop: spacing.xs }}>
            When you move to a new gym, just scan its equipment and your AI routine will automatically adapt to the available machines.
          </Text>
        </Card>
      </Animated.View>

      {/* Gym List */}
      <SectionHeader title="Your Gyms" />
      {mockGyms.map((gym, i) => (
        <Animated.View key={gym.id} entering={FadeInDown.delay(200 + i * 100).springify()}>
          <Card style={gym.isActive ? [styles.gymCard, styles.activeGymCard] : styles.gymCard}>
            <View style={styles.gymHeader}>
              <View style={[styles.gymIcon, { backgroundColor: gym.isActive ? `${colors.limePulse}15` : `${colors.textTertiary}15` }]}>
                <Ionicons
                  name="location"
                  size={22}
                  color={gym.isActive ? colors.limePulse : colors.textTertiary}
                />
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.gymNameRow}>
                  <Text variant="h3">{gym.name}</Text>
                  {gym.isActive && (
                    <View style={styles.activeBadge}>
                      <View style={styles.activeDot} />
                      <Text variant="overline" color={colors.limePulse}>
                        ACTIVE
                      </Text>
                    </View>
                  )}
                </View>
                <Text variant="bodySmall" color={colors.textTertiary}>
                  {gym.address}
                </Text>
              </View>
            </View>

            <View style={styles.gymStats}>
              <View style={styles.gymStat}>
                <Text variant="h3" color={colors.electricBlue}>
                  {gym.machines.length}
                </Text>
                <Text variant="caption" color={colors.textTertiary}>
                  machines
                </Text>
              </View>
              <View style={styles.gymStatDivider} />
              <View style={styles.gymStat}>
                <Text variant="bodyMedium" color={colors.textSecondary}>
                  {gym.scannedAt}
                </Text>
                <Text variant="caption" color={colors.textTertiary}>
                  last scan
                </Text>
              </View>
            </View>

            {/* Machine categories summary */}
            <View style={styles.categoryRow}>
              {['Free Weights', 'Cables', 'Machines'].map((cat) => {
                const count = gym.machines.filter((m) => m.category === cat).length;
                return count > 0 ? (
                  <View key={cat} style={styles.categoryChip}>
                    <Text variant="caption" color={colors.textSecondary}>
                      {cat}: {count}
                    </Text>
                  </View>
                ) : null;
              })}
            </View>

            <View style={styles.gymActions}>
              {!gym.isActive && (
                <Pressable style={styles.setActiveButton}>
                  <Text variant="labelMedium" color={colors.electricBlue}>
                    SET AS ACTIVE
                  </Text>
                </Pressable>
              )}
              <Pressable style={styles.rescanButton}>
                <Ionicons name="scan" size={16} color={colors.textSecondary} />
                <Text variant="bodySmall" color={colors.textSecondary} style={{ marginLeft: 6 }}>
                  Rescan
                </Text>
              </Pressable>
            </View>
          </Card>
        </Animated.View>
      ))}

      {/* Add New Gym */}
      <Animated.View entering={FadeInDown.delay(400).springify()}>
        <Card onPress={() => {}} style={styles.addCard}>
          <View style={styles.addContent}>
            <View style={styles.addIcon}>
              <Ionicons name="add" size={24} color={colors.electricBlue} />
            </View>
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text variant="bodyLarge">Add New Gym</Text>
              <Text variant="caption" color={colors.textSecondary}>
                Scan equipment at a different location
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
          </View>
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
  infoCard: {
    padding: spacing.xxl, alignItems: 'center',
    overflow: 'hidden', marginTop: spacing.xxl,
  },
  infoIcon: {
    width: 56, height: 56, borderRadius: 18,
    backgroundColor: `${colors.electricBlue}15`,
    alignItems: 'center', justifyContent: 'center',
  },
  gymCard: { marginBottom: spacing.md },
  activeGymCard: {
    borderWidth: 1, borderColor: `${colors.limePulse}30`,
  },
  gymHeader: { flexDirection: 'row', alignItems: 'flex-start' },
  gymIcon: {
    width: 44, height: 44, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
    marginRight: spacing.md,
  },
  gymNameRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
  },
  activeBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: `${colors.limePulse}15`, borderRadius: 6,
    paddingHorizontal: 8, paddingVertical: 2,
  },
  activeDot: {
    width: 5, height: 5, borderRadius: 3,
    backgroundColor: colors.limePulse,
  },
  gymStats: {
    flexDirection: 'row', marginTop: spacing.lg,
    paddingTop: spacing.md, borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  gymStat: { flex: 1, alignItems: 'center', gap: 2 },
  gymStatDivider: {
    width: 1, backgroundColor: colors.border, marginHorizontal: spacing.md,
  },
  categoryRow: {
    flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md,
  },
  categoryChip: {
    backgroundColor: colors.bgTertiary, borderRadius: 6,
    paddingHorizontal: spacing.sm, paddingVertical: 4,
  },
  gymActions: {
    flexDirection: 'row', justifyContent: 'flex-end',
    gap: spacing.lg, marginTop: spacing.lg,
    paddingTop: spacing.md, borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  setActiveButton: { paddingVertical: spacing.sm },
  rescanButton: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  addCard: { marginTop: spacing.md },
  addContent: { flexDirection: 'row', alignItems: 'center' },
  addIcon: {
    width: 44, height: 44, borderRadius: 14,
    backgroundColor: `${colors.electricBlue}15`,
    alignItems: 'center', justifyContent: 'center',
  },
});
