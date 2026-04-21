import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Colors, severityColor } from '../theme/colors';
import { Zone } from '../data/zones';
import { Ionicons } from '@expo/vector-icons';

type Props = { zone: Zone; onPress?: () => void };

export default function ZoneCard({ zone, onPress }: Props) {
  const color = severityColor(zone.alerts);
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={[styles.icon, { backgroundColor: Colors.primary }]}>
        <Ionicons name="add" size={16} color="#fff" />
      </View>
      <Text style={styles.name} numberOfLines={1}>{zone.name}</Text>
      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{zone.bacs}</Text>
          <Text style={styles.statLabel}>Bacs</Text>
        </View>
        <View style={styles.stat}>
          <Text style={[styles.statValue, { color }]}>{zone.alerts}</Text>
          <Text style={styles.statLabel}>Alertes</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bgCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 10,
    gap: 10,
    minWidth: 180,
    flex: 1,
  },
  icon: {
    width: 28, height: 28, borderRadius: 6,
    alignItems: 'center', justifyContent: 'center',
  },
  name: { flex: 1, fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  stats: { flexDirection: 'row', gap: 10 },
  stat: { alignItems: 'center', minWidth: 36 },
  statValue: { fontSize: 15, fontWeight: '800', color: Colors.textPrimary },
  statLabel: { fontSize: 9, color: Colors.textMuted, textTransform: 'uppercase', fontWeight: '700' },
});
