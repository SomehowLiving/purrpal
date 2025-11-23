export const designTokens = {
  colors: {
    backgroundGradient: ['#FFE5D9', '#FFF8F3'],
    successGradient: ['#10B981', '#6EE7B7'],
    amberGradient: ['#F59E0B', '#FB923C'],
    primaryAction: '#1A2A4A',
    textPrimary: '#1E293B',
    textSecondary: '#64748B',
    borderLight: '#E2E8F0',
    warningCoral: '#FB7185',
    disabledBg: '#CBD5E1',
    white: '#FFFFFF',
    transparent: 'transparent',
  },
  layout: {
    borderRadius: {
      lg: 16,
      md: 12,
      sm: 8,
    },
    spacing: {
      unit: 24,
      section: 24,
      element: 16,
      item: 12,
    },
    buttonHeight: 48,
    cardShadow: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 4,
    },
    safeAreaBottom: 34,
  },
  typography: {
    family: {
      regular: 'System',
      rounded: 'System',
    },
    sizes: {
      title: 28,
      heading: 20,
      body: 16,
      micro: 14,
      caption: 12,
    },
    weights: {
      regular: '400' as const,
      medium: '500' as const,
      bold: '700' as const,
      extrabold: '800' as const,
    },
  },
  animations: {
    spring: {
      damping: 0.7,
      stiffness: 300,
    },
    durations: {
      fast: 150,
      medium: 200,
      slow: 300,
    },
  },
};

