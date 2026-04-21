import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  label: string;
  value: string | number;
  icon?: keyof typeof Ionicons.glyphMap;
  tone?: 'primary' | 'success' | 'neutral';
  style?: ViewStyle;
};

export default function StatCard({ label, value, icon, tone = 'neutral', style }: Props) {
  const bg =
    tone === 'primary' ? Colors.primaryLight
    : tone === 'success' ? Colors.secondaryLight
    : Colors.bgMuted;
  const accent =
    tone === 'primary' ? Colors.primary
    : tone === 'success' ? Colors.secondary
    : Colors.textSecondary;

  return (
    <View style={[styles.card, { backgroundColor: bg }, style]}>
      {icon ? <Ionicons name={icon} size={20} color={accent} style={{ marginBottom: 6 }} /> : null}
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color: accent }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 12,
    padding: 14,
    minHeight: 96,
    justifyContent: 'space-between',
  },
  label: { fontSize: 12, color: Colors.textSecondary, fontWeight: '600' },
  value: { fontSize: 24, fontWeight: '800', marginTop: 4 },
});
