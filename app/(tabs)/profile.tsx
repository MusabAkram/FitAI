import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  Text,
  Card,
  StatCard,
  ListItem,
  ScreenContainer,
  SectionHeader,
} from '@/components/design-system';
import { colors, spacing, gradients, layout } from '@/constants/theme';
import { mockUser, mockWearables } from '@/data/mockData';

export default function ProfileScreen() {
  return (
    <ScreenContainer>
      {/* Profile Header */}
      <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.profileHeader}>
        <LinearGradient
          colors={['rgba(45, 122, 255, 0.15)', 'rgba(139, 92, 246, 0.08)', 'transparent']}
          style={styles.headerGradient}
        />
        <View style={styles.avatarContainer}>
          <LinearGradient
            colors={[...gradients.primaryCTA]}
            style={styles.avatar}
          >
            <Text variant="displaySmall">A</Text>
          </LinearGradient>
        </View>
        <Text variant="h1" align="center" style={{ marginTop: spacing.lg }}>
          {mockUser.name} Thompson
        </Text>
        <Text variant="bodyMedium" color={colors.textTertiary} align="center">
          Member since {mockUser.memberSince}
        </Text>
        <View style={styles.streakBadge}>
          <Ionicons name="flame" size={16} color={colors.amberGlow} />
          <Text variant="bodySmall" color={colors.amberGlow} style={{ marginLeft: spacing.xs }}>
            {mockUser.streakDays}-day streak
          </Text>
        </View>
      </Animated.View>

      {/* Stats Overview */}
      <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.statsRow}>
        <StatCard
          icon="barbell"
          iconColor={colors.electricBlue}
          value={String(mockUser.totalWorkouts)}
          label="workouts"
          compact
        />
        <View style={{ width: spacing.md }} />
        <StatCard
          icon="time"
          iconColor={colors.violetCharge}
          value={`${mockUser.totalHours}h`}
          label="total time"
          compact
        />
        <View style={{ width: spacing.md }} />
        <StatCard
          icon="trophy"
          iconColor={colors.amberGlow}
          value={String(mockUser.personalRecords)}
          label="PRs"
          compact
        />
      </Animated.View>

      {/* Connected Devices */}
      <Animated.View entering={FadeInDown.delay(300).springify()}>
        <SectionHeader
          title="Connected Devices"
          actionText="Manage"
          onAction={() => router.push('/wearables')}
        />
        <Card>
          {mockWearables.map((device, i) => (
            <View key={device.id} style={[styles.deviceRow, i < mockWearables.length - 1 && styles.deviceBorder]}>
              <View style={[styles.deviceIcon, { backgroundColor: device.isConnected ? `${colors.success}15` : `${colors.textTertiary}15` }]}>
                <Ionicons
                  name={device.type === 'apple_watch' ? 'watch' : device.type === 'oura' ? 'radio' : 'pulse'}
                  size={20}
                  color={device.isConnected ? colors.success : colors.textTertiary}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text variant="bodyLarge">{device.name}</Text>
                <Text variant="caption" color={device.isConnected ? colors.success : colors.textTertiary}>
                  {device.isConnected ? `Connected · Synced ${device.lastSync}` : 'Not connected'}
                </Text>
              </View>
              <View style={[styles.statusDot, { backgroundColor: device.isConnected ? colors.success : colors.textTertiary }]} />
            </View>
          ))}
        </Card>
      </Animated.View>

      {/* Settings Menu */}
      <Animated.View entering={FadeInDown.delay(400).springify()}>
        <SectionHeader title="Settings" />
        <View style={styles.menuList}>
          <ListItem
            icon="flag"
            iconColor={colors.electricBlue}
            title="Goals & Targets"
            subtitle="Muscle gain, strength focus"
            onPress={() => {}}
          />
          <ListItem
            icon="body"
            iconColor={colors.coralBurn}
            title="Body Measurements"
            subtitle="Track your body composition"
            onPress={() => {}}
          />
          <ListItem
            icon="nutrition"
            iconColor={colors.limePulse}
            title="Nutrition Preferences"
            subtitle="Dietary preferences & macros"
            onPress={() => {}}
          />
          <ListItem
            icon="location"
            iconColor={colors.cyanFlow}
            title="My Gyms"
            subtitle="FitLife Downtown (active)"
            onPress={() => router.push('/gym-management')}
          />
          <ListItem
            icon="notifications"
            iconColor={colors.amberGlow}
            title="Notifications"
            subtitle="Workout reminders, check-ins"
            onPress={() => {}}
          />
          <ListItem
            icon="color-palette"
            iconColor={colors.violetCharge}
            title="Appearance"
            subtitle="Dark mode"
            onPress={() => {}}
          />
          <ListItem
            icon="lock-closed"
            iconColor={colors.textSecondary}
            title="Privacy & Data"
            onPress={() => {}}
          />
          <ListItem
            icon="diamond"
            iconColor={colors.amberGlow}
            title="Subscription"
            subtitle="FitAI Pro"
            onPress={() => {}}
          />
          <ListItem
            icon="help-circle"
            iconColor={colors.textSecondary}
            title="Help & Support"
            onPress={() => {}}
          />
        </View>
      </Animated.View>

      {/* Sign Out */}
      <Animated.View entering={FadeInDown.delay(500).springify()} style={styles.footer}>
        <Pressable style={styles.signOutButton}>
          <Text variant="bodyMedium" color={colors.coralBurn}>
            Sign Out
          </Text>
        </Pressable>
        <Text variant="caption" color={colors.textTertiary} align="center">
          FitAI v1.0.0
        </Text>
      </Animated.View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  profileHeader: {
    alignItems: 'center',
    paddingTop: spacing['3xl'],
    paddingBottom: spacing.xl,
    overflow: 'hidden',
  },
  headerGradient: {
    position: 'absolute', top: 0, left: -20,
    right: -20, height: 250,
  },
  avatarContainer: {},
  avatar: {
    width: 80, height: 80, borderRadius: 24,
    alignItems: 'center', justifyContent: 'center',
  },
  streakBadge: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: `${colors.amberGlow}15`,
    borderRadius: 8, paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs, marginTop: spacing.md,
  },
  statsRow: {
    flexDirection: 'row', marginTop: spacing.lg,
  },
  deviceRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: spacing.md,
  },
  deviceBorder: {
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  deviceIcon: {
    width: 40, height: 40, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
    marginRight: spacing.md,
  },
  statusDot: {
    width: 8, height: 8, borderRadius: 4,
  },
  menuList: {},
  footer: {
    alignItems: 'center', gap: spacing.md,
    marginTop: spacing['3xl'], paddingBottom: spacing.xxl,
  },
  signOutButton: {
    paddingVertical: spacing.md, paddingHorizontal: spacing.xxl,
    borderRadius: layout.buttonRadius,
    borderWidth: 1, borderColor: `${colors.coralBurn}30`,
  },
});
