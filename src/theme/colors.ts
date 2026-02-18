export const Colors = {
  // Deep royal purple — primary brand
  primary: '#6B21A8',
  primaryLight: '#9333EA',
  primaryDark: '#4C0D8F',

  // Warm gold — accent (divine light motif)
  gold: '#F59E0B',
  goldLight: '#FDE68A',
  goldDark: '#D97706',

  // Backgrounds
  bgDeep: '#0F0520',      // night sky
  bgDark: '#1a0533',      // rich dark purple
  bgCard: '#2D1055',      // card surface
  bgCardLight: '#3D1A6E', // elevated card

  // Text
  textPrimary: '#F3E8FF',
  textSecondary: '#C4B5FD',
  textMuted: '#7C6A9E',

  // Status
  success: '#10B981',
  successLight: '#D1FAE5',
  warning: '#F59E0B',
  danger: '#EF4444',

  // Streak flame
  flame: '#F97316',
  flameDark: '#EA580C',

  // Divider
  border: '#4C1D95',

  // Premium
  premium: '#F59E0B',
  premiumGradient: ['#F59E0B', '#F97316'],

  // Tab bar
  tabActive: '#9333EA',
  tabInactive: '#7C6A9E',
  tabBar: '#1a0533',
};

export const Gradients = {
  header: ['#1a0533', '#2D1055'] as const,
  card: ['#2D1055', '#3D1A6E'] as const,
  premium: ['#F59E0B', '#F97316'] as const,
  streak: ['#F97316', '#EF4444'] as const,
  success: ['#059669', '#10B981'] as const,
  hero: ['#0F0520', '#1a0533', '#2D1055'] as const,
};
