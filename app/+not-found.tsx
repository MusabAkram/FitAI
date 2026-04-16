import { View, StyleSheet } from 'react-native';
import { Link, Stack } from 'expo-router';
import { Text } from '@/components/design-system';
import { colors, spacing } from '@/constants/theme';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View style={styles.container}>
        <Text variant="h2">Screen not found</Text>
        <Link href="/" style={styles.link}>
          <Text variant="bodyLarge" color={colors.electricBlue}>
            Go to home screen
          </Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    backgroundColor: colors.bgPrimary,
  },
  link: {
    marginTop: spacing.lg,
    paddingVertical: spacing.md,
  },
});
