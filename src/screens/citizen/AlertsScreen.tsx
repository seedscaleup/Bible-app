import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Screen from '../../components/Screen';
import ReportCard from '../../components/ReportCard';
import { Colors } from '../../theme/colors';
import { useReportsStore } from '../../store/useReportsStore';

export default function AlertsScreen() {
  const reports = useReportsStore((s) => s.reports);

  return (
    <Screen>
      <Text style={styles.title}>Alertes</Text>
      <Text style={styles.subtitle}>Suivi de vos signalements et alertes du quartier</Text>

      <View style={styles.legend}>
        <Legend color={Colors.severityLow} label="Faible" />
        <Legend color={Colors.severityMedium} label="Moyen" />
        <Legend color={Colors.severityHigh} label="Élevé" />
        <Legend color={Colors.severityCritical} label="Critique" />
      </View>

      <FlatList
        data={reports}
        keyExtractor={(r) => r.id}
        scrollEnabled={false}
        renderItem={({ item }) => <ReportCard report={item} />}
        ListEmptyComponent={<Text style={styles.empty}>Aucune alerte pour le moment.</Text>}
      />
    </Screen>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '900', color: Colors.textPrimary },
  subtitle: { fontSize: 13, color: Colors.textMuted, marginTop: 4, marginBottom: 18 },
  legend: { flexDirection: 'row', gap: 14, marginBottom: 16, flexWrap: 'wrap' },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendLabel: { fontSize: 11, color: Colors.textSecondary, fontWeight: '600' },
  empty: { textAlign: 'center', color: Colors.textMuted, fontSize: 13, marginTop: 40 },
});
