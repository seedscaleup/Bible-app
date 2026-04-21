import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { Report } from '../types';

type Props = { report: Report; onPress?: () => void };

const statusStyle = {
  en_attente: { bg: Colors.accentLight, color: Colors.accentDark, label: 'En attente' },
  en_cours: { bg: Colors.primaryLight, color: Colors.primaryDark, label: 'En cours' },
  resolu: { bg: Colors.secondaryLight, color: Colors.secondary, label: 'Résolu' },
};

const severityBorder = {
  low: Colors.severityLow,
  medium: Colors.severityMedium,
  high: Colors.severityHigh,
  critical: Colors.severityCritical,
};

export default function ReportCard({ report, onPress }: Props) {
  const st = statusStyle[report.status];
  const date = new Date(report.createdAt);
  const dateStr = date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const timeStr = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  return (
    <Pressable style={[styles.card, { borderLeftColor: severityBorder[report.severity] }]} onPress={onPress}>
      <View style={styles.row}>
        <Ionicons name="location" size={18} color={Colors.primary} />
        <Text style={styles.location} numberOfLines={1}>{report.location}</Text>
      </View>
      {report.comment ? <Text style={styles.comment} numberOfLines={2}>{report.comment}</Text> : null}
      <View style={[styles.row, { justifyContent: 'space-between', marginTop: 8 }]}>
        <View style={[styles.pill, { backgroundColor: st.bg }]}>
          <Text style={[styles.pillText, { color: st.color }]}>{st.label}</Text>
        </View>
        <Text style={styles.meta}>{dateStr} · {timeStr}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  location: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary, flexShrink: 1 },
  comment: { fontSize: 13, color: Colors.textSecondary, marginTop: 6 },
  pill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  pillText: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase' },
  meta: { fontSize: 11, color: Colors.textMuted },
});
