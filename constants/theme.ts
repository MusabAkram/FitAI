// FitAI Design System Tokens
// Premium dark-themed fitness app design system

export const colors = {
  // Core dark backgrounds
  bgPrimary: '#0A0A0F',
  bgSecondary: '#12121A',
  bgTertiary: '#1A1A26',
  surface: '#22222E',
  border: '#2A2A3A',

  // Text hierarchy
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0B8',
  textTertiary: '#6B6B80',
  textDisabled: '#3D3D50',

  // Accent palette
  electricBlue: '#2D7AFF',
  limePulse: '#B4FF39',
  coralBurn: '#FF5E5B',
  amberGlow: '#FFB830',
  violetCharge: '#8B5CF6',
  cyanFlow: '#00D4AA',

  // Semantic
  success: '#00D4AA',
  warning: '#FFB830',
  error: '#FF5E5B',
  info: '#2D7AFF',

  // Transparent overlays
  overlay: 'rgba(10, 10, 15, 0.7)',
  glassBg: 'rgba(18, 18, 26, 0.72)',
  glassBorder: 'rgba(255, 255, 255, 0.06)',
  whiteAlpha10: 'rgba(255, 255, 255, 0.1)',
  whiteAlpha05: 'rgba(255, 255, 255, 0.05)',
} as const;

export const gradients = {
  primaryCTA: ['#2D7AFF', '#8B5CF6'] as const,
  energyBurst: ['#B4FF39', '#00D4AA'] as const,
  intensityHeat: ['#FF5E5B', '#FFB830'] as const,
  premiumSurface: ['#1A1A26', '#12121A'] as const,
  heroGlow: ['#2D7AFF', '#B4FF39'] as const,
  darkFade: ['rgba(10,10,15,0)', '#0A0A0F'] as const,
  violetBlue: ['#8B5CF6', '#2D7AFF'] as const,
} as const;

export const typography = {
  displayLarge: { fontSize: 56, lineHeight: 64, fontWeight: '700' as const, letterSpacing: -1.5 },
  displayMedium: { fontSize: 44, lineHeight: 52, fontWeight: '700' as const, letterSpacing: -1 },
  displaySmall: { fontSize: 36, lineHeight: 44, fontWeight: '700' as const, letterSpacing: -0.5 },
  h1: { fontSize: 28, lineHeight: 36, fontWeight: '700' as const, letterSpacing: -0.5 },
  h2: { fontSize: 22, lineHeight: 28, fontWeight: '600' as const, letterSpacing: -0.3 },
  h3: { fontSize: 18, lineHeight: 24, fontWeight: '600' as const, letterSpacing: 0 },
  bodyLarge: { fontSize: 16, lineHeight: 24, fontWeight: '400' as const, letterSpacing: 0.1 },
  bodyMedium: { fontSize: 14, lineHeight: 20, fontWeight: '400' as const, letterSpacing: 0.15 },
  bodySmall: { fontSize: 12, lineHeight: 16, fontWeight: '400' as const, letterSpacing: 0.2 },
  labelLarge: { fontSize: 16, lineHeight: 20, fontWeight: '600' as const, letterSpacing: 0.5 },
  labelMedium: { fontSize: 13, lineHeight: 16, fontWeight: '600' as const, letterSpacing: 0.8 },
  labelSmall: { fontSize: 11, lineHeight: 14, fontWeight: '600' as const, letterSpacing: 1.0 },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' as const, letterSpacing: 0.3 },
  overline: { fontSize: 10, lineHeight: 14, fontWeight: '600' as const, letterSpacing: 1.5 },
} as const;

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
} as const;

export const layout = {
  screenPaddingH: 20,
  cardPadding: 16,
  cardRadius: 16,
  cardRadiusLarge: 20,
  buttonRadius: 12,
  buttonRadiusPill: 999,
  inputRadius: 12,
  chipRadius: 8,
  bottomTabHeight: 80,
  headerHeight: 56,
  sectionGap: 24,
  listItemHeight: 64,
} as const;

export const shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  elevated: {
    shadowColor: '#2D7AFF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },
} as const;
