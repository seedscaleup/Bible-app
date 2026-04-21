import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/Screen';
import { Colors, severityColor } from '../../theme/colors';
import { predictAccumulation } from '../../services/aiPredictionService';
import { useReportsStore } from '../../store/useReportsStore';

export default function PredictionsScreen() {
  const reports = useReportsStore((s) => s.reports);

  const predictions = useMemo(() => {
    const alertsByZone: Record<string, number> = {};
    for (const r of reports) {
      alertsByZone[r.zoneId] = (alertsByZone[r.zoneId] ?? 0) + 1;
    }
    return predictAccumulation(alertsByZone);
  }, [reports]);

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.iconBox}>
          <Ionicons name="sparkles" size={22} color={Colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Prédictions IA</Text>
          <Text style={styles.subtitle}>Volume d'alertes attendu sur 24 h par zone</Text>
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          Analyse basée sur l'historique et les signalements récents. Les zones prioritaires sont
          remontées pour la planification automatique.
        </Text>
      </View>

      <FlatList
        data={predictions}
        keyExtractor={(p) => p.zoneId}
        scrollEnabled={false}
        renderItem={({ item }) => {
          const color = severityColor(item.expectedAlerts24h);
          return (
            <View style={[styles.card, { borderLeftColor: color }]}>
              <View style={styles.cardHead}>
                <Text style={styles.zoneName}>{item.zoneName}</Text>
                <View style={[styles.badge, { backgroundColor: color }]}>
                  <Text style={styles.badgeText}>+{item.expectedAlerts24h}</Text>
                </View>
              </View>
              <Text style={styles.reco}>{item.recommendation}</Text>
              <View style={styles.confRow}>
                <View style={styles.confTrack}>
                  <View style={[styles.confFill, { width: `${item.confidence * 100}%`, backgroundColor: color }]} />
                </View>
                <Text style={styles.confLabel}>{Math.round(item.confidence * 100)}% confiance</Text>
              </View>
            </View>
          );
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  iconBox: {
    width: 46, height: 46, borderRadius: 10,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center',
  },
  title: { fontSize: 22, fontWeight: '900', color: Colors.textPrimary },
  subtitle: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },

  infoBox: {
    backgroundColor: Colors.accentLight,
    padding: 12, borderRadius: 10,
    borderLeftWidth: 3, borderLeftColor: Colors.accent,
    marginBottom: 16,
  },
  infoText: { fontSize: 12, color: Colors.textSecondary, lineHeight: 18 },

  card: {
    backgroundColor: Colors.bgCard,
    borderWidth: 1, borderColor: Colors.border,
    borderLeftWidth: 4,
    borderRadius: 10, padding: 14, marginBottom: 10,
  },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  zoneName: { fontSize: 15, fontWeight: '800', color: Colors.textPrimary },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  reco: { fontSize: 12, color: Colors.textSecondary, marginTop: 6, fontWeight: '600' },
  confRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  confTrack: { flex: 1, height: 4, backgroundColor: Colors.bgMuted, borderRadius: 2 },
  confFill: { height: '100%', borderRadius: 2 },
  confLabel: { fontSize: 10, color: Colors.textMuted, fontWeight: '700' },
});
