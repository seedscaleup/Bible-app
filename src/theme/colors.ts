// Synapse — waste management design system
// Palette: orange vif, jaune, vert nature. No gradients.

export const Colors = {
  // Primary — orange vif (Synapse SYNAP)
  primary: '#EF7822',
  primaryDark: '#C85E15',
  primaryLight: '#FFE6D4',

  // Secondary — vert nature (Synapse SE + success)
  secondary: '#2E7D32',
  secondaryDark: '#1B5E20',
  secondaryLight: '#E8F5E9',

  // Accent — jaune
  accent: '#F5C518',
  accentDark: '#D4A20A',
  accentLight: '#FFF7D6',

  // Backgrounds (light UI — matches screenshots)
  bgScreen: '#FFFFFF',
  bgMuted: '#F7F7F5',
  bgCard: '#FFFFFF',
  bgSubtle: '#F2F2EE',
  overlay: 'rgba(0,0,0,0.55)',

  // Text
  textPrimary: '#111111',
  textSecondary: '#4A4A4A',
  textMuted: '#8A8A8A',
  textInverse: '#FFFFFF',

  // Status / alert levels
  success: '#2E7D32',
  warning: '#F5C518',
  danger: '#D32F2F',
  info: '#1976D2',

  // Alert severity scale (priority)
  severityLow: '#2E7D32',      // vert
  severityMedium: '#F5C518',   // jaune
  severityHigh: '#EF7822',     // orange
  severityCritical: '#D32F2F', // rouge

  // Borders & dividers
  border: '#E5E5E0',
  borderStrong: '#CFCFC8',

  // Tab bar
  tabActive: '#EF7822',
  tabInactive: '#8A8A8A',
  tabBar: '#FFFFFF',
};

// Semantic helpers
export const severityColor = (count: number): string => {
  if (count >= 50) return Colors.severityCritical;
  if (count >= 20) return Colors.severityHigh;
  if (count >= 8) return Colors.severityMedium;
  return Colors.severityLow;
};

export const severityLabel = (count: number): string => {
  if (count >= 50) return 'Critique';
  if (count >= 20) return 'Élevé';
  if (count >= 8) return 'Moyen';
  return 'Faible';
};
