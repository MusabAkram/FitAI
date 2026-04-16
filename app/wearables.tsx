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
import { mockWearables, mockHealthMetrics } from '@/data/mockData';

export default function WearablesScreen() {
  return (
    <ScreenContainer>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </Pressable>
        <Text variant="h3">Connected Devices</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Banner */}
      <Animated.View entering={FadeInDown.delay(100).springify()}>
        <Card style={styles.banner}>
          <LinearGradient
            colors={['rgba(45, 122, 255, 0.1)', 'rgba(0, 212, 170, 0.05)']}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <View style={styles.bannerIcon}>
            <Ionicons name="sync" size={28} color={colors.electricBlue} />
          </View>
          <Text variant="h2" align="center" style={{ marginTop: spacing.lg }}>
            All Your Data,{'\n'}One Dashboard
          </Text>
          <Text variant="bodyMedium" color={colors.textSecondary} align="center" style={{ marginTop: spacing.sm }}>
            Connect your wearables to sync health data automatically with your AI workout plan.
          </Text>
        </Card>
      </Animated.View>

      {/* Connected Devices */}
      <SectionHeader title="Devices" />
      {mockWearables.map((device, i) => (
        <Animated.View key={device.id} entering={FadeInDown.delay(200 + i * 80).springify()}>
          <Card style={styles.deviceCard}>
            <View style={styles.deviceRow}>
              <View style={[styles.deviceIcon, { backgroundColor: device.isConnected ? `${colors.success}15` : `${colors.textTertiary}15` }]}>
                <Ionicons
                  name={device.type === 'apple_watch' ? 'watch' : device.type === 'oura' ? 'radio' : 'pulse'}
                  size={24}
                  color={device.isConnected ? colors.success : colors.textTertiary}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text variant="bodyLarge">{device.name}</Text>
                <Text variant="caption" color={device.isConnected ? colors.success : colors.textTertiary}>
                  {device.isConnected ? `Connected · Last sync: ${device.lastSync}` : 'Not connected'}
                </Text>
              </View>
              <Pressable
                style={[
                  styles.connectButton,
                  device.isConnected && { backgroundColor: `${colors.success}15`, borderColor: `${colors.success}30` },
                ]}
              >
                <Text
                  variant="labelSmall"
                  color={device.isConnected ? colors.success : colors.electricBlue}
                  style={{ textTransform: 'none', letterSpacing: 0 }}
                >
                  {device.isConnected ? 'Connected' : 'Connect'}
                </Text>
              </Pressable>
            </View>

            {device.isConnected && (
              <View style={styles.deviceData}>
                {device.type === 'apple_watch' && (
                  <View style={styles.dataRow}>
                    <DataPill icon="heart" color={colors.coralBurn} label="HR" value={`${mockHealthMetrics.heartRate} bpm`} />
                    <DataPill icon="flame" color={colors.amberGlow} label="Cal" value={`${mockHealthMetrics.caloriesBurned}`} />
                    <DataPill icon="footsteps" color={colors.cyanFlow} label="Steps" value={mockHealthMetrics.steps.toLocaleString()} />
                  </View>
                )}
                {device.type === 'oura' && (
                  <View style={styles.dataRow}>
                    <DataPill icon="moon" color={colors.violetCharge} label="Sleep" value={`${mockHealthMetrics.sleepHours}h`} />
                    <DataPill icon="pulse" color={colors.electricBlue} label="HRV" value={`${mockHealthMetrics.hrv} ms`} />
                    <DataPill icon="shield-checkmark" color={colors.limePulse} label="Ready" value={`${mockHealthMetrics.readinessScore}`} />
                  </View>
                )}
              </View>
            )}
          </Card>
        </Animated.View>
      ))}

      {/* Synced Data Overview */}
      <Animated.View entering={FadeInDown.delay(500).springify()}>
        <SectionHeader title="Synced Health Data" />
        <Card>
          {[
            { icon: 'heart' as const, label: 'Resting Heart Rate', value: `${mockHealthMetrics.heartRate} bpm`, color: colors.coralBurn },
            { icon: 'pulse' as const, label: 'Heart Rate Variability', value: `${mockHealthMetrics.hrv} ms`, color: colors.electricBlue },
            { icon: 'moon' as const, label: 'Sleep Duration', value: `${mockHealthMetrics.sleepHours} hours`, color: colors.violetCharge },
            { icon: 'bed' as const, label: 'Sleep Score', value: `${mockHealthMetrics.sleepScore}/100`, color: colors.violetCharge },
            { icon: 'shield-checkmark' as const, label: 'Recovery Score', value: `${mockHealthMetrics.recoveryScore}/100`, color: colors.limePulse },
            { icon: 'flame' as const, label: 'Calories Burned', value: `${mockHealthMetrics.caloriesBurned} kcal`, color: colors.amberGlow },
            { icon: 'walk' as const, label: 'Active Minutes', value: `${mockHealthMetrics.activeMinutes} min`, color: colors.cyanFlow },
          ].map((item, i) => (
            <View key={i} style={[styles.healthRow, i < 6 && styles.healthBorder]}>
              <View style={[styles.healthIcon, { backgroundColor: `${item.color}15` }]}>
                <Ionicons name={item.icon} size={16} color={item.color} />
              </View>
              <Text variant="bodyMedium" style={{ flex: 1 }}>
                {item.label}
              </Text>
              <Text variant="bodyMedium" color={item.color}>
                {item.value}
              </Text>
            </View>
          ))}
        </Card>
      </Animated.View>

      {/* How AI Uses Data */}
      <Animated.View entering={FadeInDown.delay(600).springify()}>
        <Card style={styles.aiCard}>
          <View style={styles.aiHeader}>
            <Ionicons name="sparkles" size={20} color={colors.electricBlue} />
            <Text variant="bodyLarge" style={{ marginLeft: spacing.sm }}>
              How AI Uses Your Data
            </Text>
          </View>
          <Text variant="bodySmall" color={colors.textSecondary} style={{ marginTop: spacing.md }}>
            Your wearable data is analyzed to optimize workout intensity, recovery periods, and training volume. Low recovery scores may trigger lighter workout days, while high readiness scores unlock more challenging sessions.
          </Text>
        </Card>
      </Animated.View>
    </ScreenContainer>
  );
}

function DataPill({ icon, color, label, value }: {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  label: string;
  value: string;
}) {
  return (
    <View style={dpStyles.pill}>
      <Ionicons name={icon} size={12} color={color} />
      <Text variant="caption" color={colors.textTertiary}>
        {label}:
      </Text>
      <Text variant="caption" color={color}>
        {value}
      </Text>
    </View>
  );
}

const dpStyles = StyleSheet.create({
  pill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: colors.bgTertiary, borderRadius: 6,
    paddingHorizontal: spacing.sm, paddingVertical: spacing.xs,
  },
});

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
  banner: {
    padding: spacing.xxl, alignItems: 'center',
    overflow: 'hidden', marginTop: spacing.xxl,
  },
  bannerIcon: {
    width: 64, height: 64, borderRadius: 20,
    backgroundColor: `${colors.electricBlue}15`,
    alignItems: 'center', justifyContent: 'center',
  },
  deviceCard: { marginBottom: spacing.sm },
  deviceRow: {
    flexDirection: 'row', alignItems: 'center',
  },
  deviceIcon: {
    width: 48, height: 48, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
    marginRight: spacing.md,
  },
  connectButton: {
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderRadius: 8, borderWidth: 1, borderColor: `${colors.electricBlue}30`,
    backgroundColor: `${colors.electricBlue}10`,
  },
  deviceData: {
    marginTop: spacing.md, paddingTop: spacing.md,
    borderTopWidth: 1, borderTopColor: colors.border,
  },
  dataRow: {
    flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap',
  },
  healthRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: spacing.md,
  },
  healthBorder: {
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  healthIcon: {
    width: 32, height: 32, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
    marginRight: spacing.md,
  },
  aiCard: {
    marginTop: spacing.xxl, borderWidth: 1,
    borderColor: `${colors.electricBlue}30`,
  },
  aiHeader: { flexDirection: 'row', alignItems: 'center' },
});
