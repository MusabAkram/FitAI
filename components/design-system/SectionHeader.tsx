import { View, Pressable, StyleSheet } from 'react-native';
import { Text } from './Text';
import { colors, spacing } from '@/constants/theme';

interface SectionHeaderProps {
  title: string;
  actionText?: string;
  onAction?: () => void;
}

export function SectionHeader({ title, actionText, onAction }: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <Text variant="h3">{title}</Text>
      {actionText && onAction && (
        <Pressable onPress={onAction}>
          <Text variant="bodySmall" color={colors.electricBlue}>
            {actionText}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    marginTop: spacing.xxl,
  },
});
