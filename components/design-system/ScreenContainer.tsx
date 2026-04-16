import { View, ScrollView, StyleSheet, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, layout } from '@/constants/theme';

interface ScreenContainerProps {
  children: React.ReactNode;
  scrollable?: boolean;
  padded?: boolean;
  style?: ViewStyle;
  edges?: ('top' | 'bottom')[];
}

export function ScreenContainer({
  children,
  scrollable = true,
  padded = true,
  style,
  edges = ['top'],
}: ScreenContainerProps) {
  const insets = useSafeAreaInsets();

  const containerStyle: ViewStyle = {
    flex: 1,
    backgroundColor: colors.bgPrimary,
    paddingTop: edges.includes('top') ? insets.top : 0,
    paddingBottom: edges.includes('bottom') ? insets.bottom : 0,
  };

  const contentStyle: ViewStyle = {
    paddingHorizontal: padded ? layout.screenPaddingH : 0,
  };

  if (scrollable) {
    return (
      <View style={containerStyle}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[contentStyle, { paddingBottom: 120 }, style]}
        >
          {children}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[containerStyle, contentStyle, style]}>
      {children}
    </View>
  );
}
