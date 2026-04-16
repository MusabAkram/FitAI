import { View, StyleSheet, Pressable, FlatList } from 'react-native';
import { router } from 'expo-router';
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
import { mockGyms, mockGymMachines } from '@/data/mockData';

export default function ScannerScreen() {
  const activeGym = mockGyms.find((g) => g.isActive);

  return (
    <ScreenContainer>
      <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
        <Text variant="h1">Gym Scanner</Text>
      </Animated.View>

      {/* Scan CTA */}
      <Animated.View entering={FadeInDown.delay(200).springify()}>
        <Card style={styles.scanCard}>
          <LinearGradient
            colors={['rgba(45, 122, 255, 0.12)', 'rgba(139, 92, 246, 0.06)']}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <View style={styles.scanIcon}>
            <LinearGradient
              colors={[...gradients.primaryCTA]}
              style={styles.scanIconGradient}
            >
              <Ionicons name="camera" size={32} color={colors.textPrimary} />
            </LinearGradient>
          </View>
          <Text variant="h2" align="center" style={{ marginTop: spacing.xl }}>
            Scan Your Equipment
          </Text>
          <Text variant="bodyMedium" color={colors.textSecondary} align="center" style={styles.scanDesc}>
            Point your camera at any gym machine and our AI will identify it, then customize your workout routine to use available equipment.
          </Text>
          <Pressable style={styles.scanButton}>
            <LinearGradient
              colors={[...gradients.primaryCTA]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.scanButtonGradient}
            >
              <Ionicons name="scan" size={20} color={colors.textPrimary} />
              <Text variant="labelMedium" style={{ marginLeft: spacing.sm }}>
                START SCANNING
              </Text>
            </LinearGradient>
          </Pressable>
        </Card>
      </Animated.View>

      {/* Current Gym */}
      <Animated.View entering={FadeInDown.delay(300).springify()}>
        <SectionHeader
          title="Current Gym"
          actionText="Manage"
          onAction={() => router.push('/gym-management')}
        />
        {activeGym && (
          <Card style={styles.gymCard}>
            <View style={styles.gymRow}>
              <View style={styles.gymIcon}>
                <Ionicons name="location" size={22} color={colors.electricBlue} />
              </View>
              <View style={{ flex: 1 }}>
                <Text variant="bodyLarge">{activeGym.name}</Text>
                <Text variant="caption" color={colors.textTertiary}>
                  {activeGym.address}
                </Text>
                <Text variant="caption" color={colors.textTertiary}>
                  {activeGym.machines.length} machines scanned · Last scan: {activeGym.scannedAt}
                </Text>
              </View>
              <View style={styles.activeIndicator}>
                <View style={styles.activeDot} />
                <Text variant="overline" color={colors.success}>
                  ACTIVE
                </Text>
              </View>
            </View>
          </Card>
        )}
      </Animated.View>

      {/* Scanned Equipment */}
      <Animated.View entering={FadeInDown.delay(400).springify()}>
        <SectionHeader
          title={`Scanned Equipment (${mockGymMachines.length})`}
        />
        <View style={styles.equipmentGrid}>
          {mockGymMachines.map((machine) => (
            <Card key={machine.id} style={styles.equipmentCard}>
              <View style={styles.equipmentIcon}>
                <Ionicons name="fitness" size={24} color={colors.textTertiary} />
              </View>
              <Text variant="bodySmall" align="center" numberOfLines={2} style={{ marginTop: spacing.sm }}>
                {machine.name}
              </Text>
              <View style={styles.equipmentChips}>
                {machine.muscleGroups.slice(0, 2).map((mg) => (
                  <Text key={mg} variant="overline" color={colors.textTertiary}>
                    {mg.toUpperCase()}
                  </Text>
                ))}
              </View>
            </Card>
          ))}
        </View>
      </Animated.View>

      {/* Switching Gyms CTA */}
      <Animated.View entering={FadeInDown.delay(500).springify()}>
        <Card style={styles.switchCard}>
          <View style={styles.switchRow}>
            <Ionicons name="swap-horizontal" size={24} color={colors.amberGlow} />
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text variant="bodyLarge">Switching Gyms?</Text>
              <Text variant="caption" color={colors.textSecondary}>
                Scan your new gym's equipment and your AI routine will adapt automatically.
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
    marginTop: spacing.lg, marginBottom: spacing.xxl,
  },
  scanCard: {
    padding: spacing.xxl, alignItems: 'center',
    overflow: 'hidden',
  },
  scanIcon: { marginTop: spacing.sm },
  scanIconGradient: {
    width: 80, height: 80, borderRadius: 24,
    alignItems: 'center', justifyContent: 'center',
  },
  scanDesc: {
    marginTop: spacing.sm, marginBottom: spacing.xl,
    maxWidth: 280,
  },
  scanButton: { width: '100%' },
  scanButtonGradient: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', paddingVertical: spacing.md,
    borderRadius: layout.buttonRadius,
  },
  gymCard: {},
  gymRow: {
    flexDirection: 'row', alignItems: 'flex-start',
  },
  gymIcon: {
    width: 44, height: 44, borderRadius: 14,
    backgroundColor: `${colors.electricBlue}15`,
    alignItems: 'center', justifyContent: 'center',
    marginRight: spacing.md,
  },
  activeIndicator: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
  },
  activeDot: {
    width: 6, height: 6, borderRadius: 3,
    backgroundColor: colors.success,
  },
  equipmentGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    gap: spacing.sm,
  },
  equipmentCard: {
    width: '31%', alignItems: 'center',
    paddingVertical: spacing.lg, paddingHorizontal: spacing.sm,
  },
  equipmentIcon: {
    width: 48, height: 48, borderRadius: 14,
    backgroundColor: colors.bgTertiary,
    alignItems: 'center', justifyContent: 'center',
  },
  equipmentChips: {
    marginTop: spacing.xs, gap: 2, alignItems: 'center',
  },
  switchCard: { marginTop: spacing.xxl },
  switchRow: {
    flexDirection: 'row', alignItems: 'center',
  },
});
