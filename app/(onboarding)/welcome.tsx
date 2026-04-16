import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Text, Button } from '@/components/design-system';
import { colors, spacing, gradients } from '@/constants/theme';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <LinearGradient
        colors={['rgba(45, 122, 255, 0.15)', 'rgba(139, 92, 246, 0.08)', 'transparent']}
        style={styles.topGradient}
      />

      <View style={styles.content}>
        <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.logoContainer}>
          <LinearGradient
            colors={[...gradients.primaryCTA]}
            style={styles.logoGradient}
          >
            <Ionicons name="fitness" size={48} color={colors.textPrimary} />
          </LinearGradient>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(400).springify()} style={styles.titleContainer}>
          <Text variant="displaySmall" align="center">
            YOUR FITNESS,
          </Text>
          <Text variant="displaySmall" align="center" color={colors.electricBlue}>
            REIMAGINED.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(600).springify()}>
          <Text variant="bodyLarge" color={colors.textSecondary} align="center" style={styles.subtitle}>
            AI-powered workouts, smart machine scanning, and all your health data in one place.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(800).springify()} style={styles.features}>
          {[
            { icon: 'sparkles' as const, text: 'AI-generated workout routines' },
            { icon: 'camera' as const, text: 'Scan gym machines instantly' },
            { icon: 'watch' as const, text: 'Sync all your wearables' },
          ].map((feature, i) => (
            <View key={i} style={styles.featureRow}>
              <View style={styles.featureIcon}>
                <Ionicons name={feature.icon} size={16} color={colors.electricBlue} />
              </View>
              <Text variant="bodyMedium" color={colors.textSecondary}>
                {feature.text}
              </Text>
            </View>
          ))}
        </Animated.View>
      </View>

      <Animated.View entering={FadeInDown.delay(1000).springify()} style={styles.footer}>
        <Button
          title="GET STARTED"
          onPress={() => router.push('/(onboarding)/gender')}
        />
        <View style={styles.signinRow}>
          <Text variant="bodyMedium" color={colors.textTertiary}>
            Already a member?{' '}
          </Text>
          <Text
            variant="bodyMedium"
            color={colors.electricBlue}
            onPress={() => router.replace('/(tabs)')}
          >
            Sign In
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 400,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing['3xl'],
  },
  logoContainer: {
    marginBottom: spacing['4xl'],
  },
  logoGradient: {
    width: 96,
    height: 96,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    marginBottom: spacing.xl,
  },
  subtitle: {
    maxWidth: 300,
    marginBottom: spacing['3xl'],
  },
  features: {
    gap: spacing.md,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: `${colors.electricBlue}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
    alignItems: 'center',
  },
  signinRow: {
    flexDirection: 'row',
  },
});
