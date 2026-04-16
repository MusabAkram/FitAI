import { View, StyleSheet, Pressable, TextInput } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useState } from 'react';
import {
  Text,
  Card,
  Button,
  Input,
  ScreenContainer,
  SectionHeader,
} from '@/components/design-system';
import { colors, spacing, gradients, layout } from '@/constants/theme';

const ENERGY_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function CheckInScreen() {
  const [weight, setWeight] = useState('82.0');
  const [accomplishments, setAccomplishments] = useState('');
  const [struggles, setStruggles] = useState('');
  const [energy, setEnergy] = useState(7);
  const [adherence, setAdherence] = useState(80);

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.closeButton}>
          <Ionicons name="close" size={22} color={colors.textPrimary} />
        </Pressable>
        <Text variant="h3">Weekly Check-In</Text>
        <View style={{ width: 40 }} />
      </View>

      <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.intro}>
        <View style={styles.aiIcon}>
          <Ionicons name="sparkles" size={24} color={colors.electricBlue} />
        </View>
        <Text variant="bodyLarge" color={colors.textSecondary} align="center" style={{ marginTop: spacing.lg }}>
          Tell me about your week so I can adjust your training plan for optimal results.
        </Text>
        <Text variant="caption" color={colors.textTertiary} align="center" style={{ marginTop: spacing.sm }}>
          Week 13 · April 13, 2026
        </Text>
      </Animated.View>

      {/* Current Weight */}
      <Animated.View entering={FadeInDown.delay(200).springify()}>
        <SectionHeader title="Current Weight" />
        <Input
          label="BODY WEIGHT"
          value={weight}
          onChangeText={setWeight}
          keyboardType="decimal-pad"
          suffix="kg"
        />
      </Animated.View>

      {/* Accomplishments */}
      <Animated.View entering={FadeInDown.delay(300).springify()}>
        <SectionHeader title="What went well?" />
        <Card>
          <TextInput
            style={styles.textArea}
            placeholder="Hit any PRs? Completed all workouts? Improved on a movement?"
            placeholderTextColor={colors.textTertiary}
            multiline
            numberOfLines={4}
            value={accomplishments}
            onChangeText={setAccomplishments}
            textAlignVertical="top"
          />
        </Card>
      </Animated.View>

      {/* Struggles */}
      <Animated.View entering={FadeInDown.delay(400).springify()}>
        <SectionHeader title="What was challenging?" />
        <Card>
          <TextInput
            style={styles.textArea}
            placeholder="Any pain or discomfort? Missed workouts? Low motivation?"
            placeholderTextColor={colors.textTertiary}
            multiline
            numberOfLines={4}
            value={struggles}
            onChangeText={setStruggles}
            textAlignVertical="top"
          />
        </Card>
      </Animated.View>

      {/* Energy Level */}
      <Animated.View entering={FadeInDown.delay(500).springify()}>
        <SectionHeader title="Energy Level" />
        <Card>
          <Text variant="bodySmall" color={colors.textSecondary} style={{ marginBottom: spacing.lg }}>
            How was your overall energy this week?
          </Text>
          <View style={styles.energyRow}>
            {ENERGY_LEVELS.map((level) => (
              <Pressable
                key={level}
                onPress={() => setEnergy(level)}
                style={[
                  styles.energyButton,
                  energy === level && { backgroundColor: getEnergyColor(level), borderColor: getEnergyColor(level) },
                ]}
              >
                <Text
                  variant="labelSmall"
                  color={energy === level ? colors.bgPrimary : colors.textTertiary}
                  style={{ textTransform: 'none', letterSpacing: 0 }}
                >
                  {level}
                </Text>
              </Pressable>
            ))}
          </View>
          <Text variant="caption" color={getEnergyColor(energy)} align="center" style={{ marginTop: spacing.md }}>
            {getEnergyLabel(energy)}
          </Text>
        </Card>
      </Animated.View>

      {/* Adherence */}
      <Animated.View entering={FadeInDown.delay(600).springify()}>
        <SectionHeader title="Workout Adherence" />
        <Card>
          <Text variant="bodySmall" color={colors.textSecondary} style={{ marginBottom: spacing.lg }}>
            What percentage of planned workouts did you complete?
          </Text>
          <View style={styles.adherenceRow}>
            {[60, 70, 80, 90, 100].map((pct) => (
              <Pressable
                key={pct}
                onPress={() => setAdherence(pct)}
                style={[
                  styles.adherenceButton,
                  adherence === pct && { backgroundColor: `${colors.electricBlue}20`, borderColor: colors.electricBlue },
                ]}
              >
                <Text
                  variant="bodyMedium"
                  color={adherence === pct ? colors.electricBlue : colors.textTertiary}
                >
                  {pct}%
                </Text>
              </Pressable>
            ))}
          </View>
        </Card>
      </Animated.View>

      {/* Submit */}
      <Animated.View entering={FadeInDown.delay(700).springify()} style={styles.footer}>
        <Button
          title="SUBMIT CHECK-IN"
          onPress={() => router.back()}
          icon={<Ionicons name="sparkles" size={18} color={colors.textPrimary} />}
        />
        <Text variant="caption" color={colors.textTertiary} align="center" style={{ marginTop: spacing.md }}>
          Your AI coach will analyze this and adjust your routine within minutes.
        </Text>
      </Animated.View>
    </ScreenContainer>
  );
}

function getEnergyColor(level: number): string {
  if (level <= 3) return colors.coralBurn;
  if (level <= 5) return colors.amberGlow;
  if (level <= 7) return colors.electricBlue;
  return colors.limePulse;
}

function getEnergyLabel(level: number): string {
  if (level <= 2) return 'Very Low';
  if (level <= 4) return 'Low';
  if (level <= 6) return 'Moderate';
  if (level <= 8) return 'Good';
  return 'Excellent';
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginTop: spacing.lg,
  },
  closeButton: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: colors.bgSecondary,
    alignItems: 'center', justifyContent: 'center',
  },
  intro: {
    alignItems: 'center', paddingVertical: spacing.xxl,
  },
  aiIcon: {
    width: 56, height: 56, borderRadius: 18,
    backgroundColor: `${colors.electricBlue}15`,
    alignItems: 'center', justifyContent: 'center',
  },
  textArea: {
    color: colors.textPrimary, fontSize: 14,
    lineHeight: 20, minHeight: 80,
  },
  energyRow: {
    flexDirection: 'row', justifyContent: 'space-between',
  },
  energyButton: {
    width: 30, height: 30, borderRadius: 8,
    backgroundColor: colors.bgTertiary, borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  adherenceRow: {
    flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm,
  },
  adherenceButton: {
    flex: 1, paddingVertical: spacing.md, borderRadius: layout.buttonRadius,
    backgroundColor: colors.bgTertiary, borderWidth: 1,
    borderColor: colors.border, alignItems: 'center',
  },
  footer: { marginTop: spacing['3xl'] },
});
