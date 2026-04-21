import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Screen from '../../components/Screen';
import Logo from '../../components/Logo';
import MapView from '../../components/MapView';
import MissionCard from '../../components/MissionCard';
import ZoneCard from '../../components/ZoneCard';
import StatCard from '../../components/StatCard';
import { Colors } from '../../theme/colors';
import { useUserStore } from '../../store/useUserStore';
import { useReportsStore } from '../../store/useReportsStore';
import { useMissionsStore } from '../../store/useMissionsStore';
import { ZONES } from '../../data/zones';

export default function SupervisorDashboardScreen() {
  const user = useUserStore((s) => s.user);
  const reports = useReportsStore((s) => s.reports);
  const missions = useMissionsStore((s) => s.missions);
  const nav = useNavigation<any>();
  const { width } = useWindowDimensions();
  const isWide = width > 960;

  const [highlightedZone, setHighlightedZone] = useState<string | undefined>();

  const stats = useMemo(() => {
    const totalBacs = ZONES.reduce((s, z) => s + z.bacs, 0);
    const totalAlerts = ZONES.reduce((s, z) => s + z.alerts, 0);
    return {
      bacs: totalBacs,
      alertsAvg: Math.round(totalAlerts / ZONES.length),
      capteursDef: 8,
      missions: missions.length,
    };
  }, [missions.length]);

  const inProgress = missions.filter((m) => m.status === 'en_cours');
  const waiting = missions.filter((m) => m.status === 'en_attente');

  return (
    <Screen padded={false} scroll={false}>
      {/* Barre d'entête */}
      <View style={styles.topBar}>
        <Logo size="md" />
        <View style={styles.topRight}>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.hello}>Hello, <Text style={styles.name}>{user?.name ?? 'Superviseur'}</Text></Text>
            <Text style={styles.role}>SUPERVISEUR</Text>
          </View>
          <View style={styles.avatar}>
            <Ionicons name="person" size={22} color={Colors.primary} />
          </View>
          <Pressable>
            <View style={styles.bellWrap}>
              <Ionicons name="notifications" size={22} color={Colors.textSecondary} />
              <View style={styles.bellBadge}>
                <Text style={styles.bellBadgeText}>08</Text>
              </View>
            </View>
          </Pressable>
          <Ionicons name="settings-outline" size={22} color={Colors.textSecondary} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Résolution + stats */}
        <View style={styles.resolutionRow}>
          <View style={styles.resolutionBlock}>
            <View style={styles.orangeStripe} />
            <Text style={styles.resolutionCity}>Ville de Douala</Text>
            <Text style={styles.resolutionTitle}>Pourcentage de ram.</Text>
            <Text style={styles.resolutionSub}>Ramassage planifiées et en cours</Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: '62%' }]} />
            </View>
            <View style={styles.resolutionDates}>
              <Dates label="Dern Alerte" value="5 fév. 2024" />
              <Dates label="Last update" value="5 avr. 2024" />
              <Dates label="Statut" value="En cours" tone="orange" />
            </View>
          </View>

          <View style={[styles.statGrid, isWide ? { width: 640 } : null]}>
            <StatCard label="Nombre de bacs" value={stats.bacs} icon="trash-outline" tone="primary" />
            <StatCard label="Alertes moyennes" value={stats.alertsAvg} icon="warning-outline" tone="neutral" />
            <StatCard label="Capteurs HS" value={stats.capteursDef} icon="hardware-chip-outline" tone="neutral" />
            <StatCard label="Missions" value={321} icon="people-outline" tone="success" />
          </View>
        </View>

        {/* Map + Missions */}
        <View style={[styles.twoCol, isWide ? styles.twoColWide : null]}>
          <View style={styles.colMain}>
            <Text style={styles.sectionTitle}>Map de la ville</Text>
            <Text style={styles.sectionMeta}>Total des alertes : {ZONES.reduce((s, z) => s + z.alerts, 0)}</Text>
            <MapView height={isWide ? 420 : 300} onZonePress={setHighlightedZone} highlightedId={highlightedZone} />

            <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Zones de concentration</Text>
            <View style={styles.zonesGrid}>
              {ZONES.map((z) => (
                <View key={z.id} style={styles.zoneCell}>
                  <ZoneCard zone={z} onPress={() => setHighlightedZone(z.id)} />
                </View>
              ))}
            </View>
          </View>

          <View style={styles.colSide}>
            <View style={styles.sideHeader}>
              <Text style={styles.sectionTitle}>Missions en cours</Text>
              <Pressable onPress={() => nav.navigate('Missions')}>
                <Ionicons name="grid" size={20} color={Colors.primary} />
              </Pressable>
            </View>
            <Text style={styles.sectionMeta}>Programmation en cours</Text>
            {inProgress.map((m) => (
              <MissionCard key={m.id} mission={m} onPress={() => nav.navigate('Missions')} />
            ))}
            <Pressable onPress={() => nav.navigate('Missions')}>
              <Text style={styles.showAll}>Afficher toute la liste</Text>
            </Pressable>

            <Text style={[styles.sectionTitle, { marginTop: 18 }]}>Mission en attente</Text>
            <Text style={styles.sectionMeta}>Programmation prévue</Text>
            {waiting.map((m) => (
              <MissionCard key={m.id} mission={m} onPress={() => nav.navigate('Missions')} />
            ))}
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

function Dates({ label, value, tone }: { label: string; value: string; tone?: 'orange' }) {
  return (
    <View>
      <Text style={styles.datesLabel}>{label}</Text>
      <Text style={[styles.datesValue, tone === 'orange' && { color: Colors.primary }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
    backgroundColor: Colors.bgCard,
  },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  hello: { fontSize: 13, color: Colors.textSecondary },
  name: { color: Colors.textPrimary, fontWeight: '800' },
  role: { fontSize: 10, color: Colors.textMuted, fontWeight: '700' },
  avatar: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center',
  },
  bellWrap: { position: 'relative' },
  bellBadge: {
    position: 'absolute', top: -6, right: -8,
    backgroundColor: Colors.accent, paddingHorizontal: 5, paddingVertical: 1,
    borderRadius: 10, minWidth: 20, alignItems: 'center',
  },
  bellBadgeText: { fontSize: 10, fontWeight: '800', color: Colors.textPrimary },

  scroll: { padding: 16, paddingBottom: 48, gap: 16 },

  resolutionRow: { flexDirection: 'row', gap: 12, flexWrap: 'wrap' },
  resolutionBlock: {
    flex: 1, minWidth: 320,
    backgroundColor: Colors.bgCard, borderRadius: 12,
    padding: 16, borderWidth: 1, borderColor: Colors.border,
    position: 'relative',
  },
  orangeStripe: { position: 'absolute', left: 0, top: 10, bottom: 10, width: 3, backgroundColor: Colors.primary, borderRadius: 2 },
  resolutionCity: { fontSize: 11, color: Colors.primary, fontWeight: '800', marginLeft: 8 },
  resolutionTitle: { fontSize: 20, fontWeight: '900', color: Colors.textPrimary, marginLeft: 8 },
  resolutionSub: { fontSize: 11, color: Colors.textMuted, marginLeft: 8, marginBottom: 10 },
  progressTrack: { height: 6, backgroundColor: Colors.bgMuted, borderRadius: 3, marginLeft: 8, marginRight: 8, marginBottom: 10 },
  progressFill: { height: '100%', backgroundColor: Colors.primary, borderRadius: 3 },
  resolutionDates: { flexDirection: 'row', gap: 24, marginLeft: 8 },
  datesLabel: { fontSize: 10, color: Colors.textMuted, fontWeight: '700' },
  datesValue: { fontSize: 12, color: Colors.textPrimary, fontWeight: '800' },

  statGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, flex: 1, minWidth: 320 },

  twoCol: { flexDirection: 'column', gap: 16 },
  twoColWide: { flexDirection: 'row' },
  colMain: { flex: 2, minWidth: 320 },
  colSide: { flex: 1, minWidth: 300, gap: 6 },

  sideHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 16, fontWeight: '900', color: Colors.secondary, marginBottom: 2 },
  sectionMeta: { fontSize: 11, color: Colors.textMuted, marginBottom: 10 },
  showAll: { color: Colors.primary, fontWeight: '700', fontSize: 12, textAlign: 'right', marginTop: 4 },

  zonesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  zoneCell: { width: '32%', minWidth: 180 },
});
