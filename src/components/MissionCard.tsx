import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { Mission } from '../types';
import { useMissionsStore } from '../store/useMissionsStore';

type Props = { mission: Mission; onPress?: () => void };

function formatDuration(min: number) {
  if (min <= 0) return '--:--:--';
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, '0')} : ${String(m).padStart(2, '0')} : 00`;
}

export default function MissionCard({ mission, onPress }: Props) {
  const teams = useMissionsStore((s) => s.teams);
  const members = useMissionsStore((s) => s.members);
  const team = teams.find((t) => t.id === mission.teamId);
  const leader = team ? members.find((m) => m.id === team.leaderId) : null;

  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.metaLabel}>ID: {mission.id}</Text>
          <View style={styles.codeRow}>
            <Text style={styles.code}>{mission.code}</Text>
            <Ionicons name="open-outline" size={16} color={Colors.primary} />
          </View>
        </View>
        <StepDots current={mission.step} total={mission.totalSteps} />
      </View>

      <Text style={styles.subLabel}>
        Chef d'équipe : <Text style={styles.subValue}>{leader?.name ?? '—'}</Text>
      </Text>

      <View style={styles.divider} />

      <View style={styles.footer}>
        <Text style={styles.subLabel}>
          Statut : <Text style={[styles.subValue, statusTone(mission.status)]}>{statusLabel(mission.status)}</Text>
        </Text>
        <View style={styles.timeRow}>
          <Ionicons name="time-outline" size={14} color={Colors.textMuted} />
          <Text style={styles.time}>{formatDuration(mission.durationMinutes)}</Text>
        </View>
      </View>
    </Pressable>
  );
}

function StepDots({ current, total }: { current: number; total: number }) {
  return (
    <View style={styles.dots}>
      {Array.from({ length: total }).map((_, i) => {
        const n = i + 1;
        const active = n === current;
        const done = n < current;
        return (
          <React.Fragment key={n}>
            {i > 0 ? <View style={styles.dotLine} /> : null}
            <View style={[styles.dot, done ? styles.dotDone : active ? styles.dotActive : styles.dotIdle]}>
              <Text style={[styles.dotText, (done || active) && { color: '#fff' }]}>{n}</Text>
            </View>
          </React.Fragment>
        );
      })}
    </View>
  );
}

const statusLabel = (s: Mission['status']) => (s === 'en_cours' ? 'En cours' : s === 'termine' ? 'Terminé' : 'En attente');
const statusTone = (s: Mission['status']) => ({
  color: s === 'en_cours' ? Colors.primary : s === 'termine' ? Colors.secondary : Colors.accentDark,
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  metaLabel: { fontSize: 11, color: Colors.textMuted, fontWeight: '600' },
  codeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  code: { fontSize: 16, fontWeight: '800', color: Colors.textPrimary },
  subLabel: { fontSize: 12, color: Colors.textSecondary, marginTop: 6 },
  subValue: { color: Colors.textPrimary, fontWeight: '700' },
  divider: { height: 2, backgroundColor: Colors.primary, borderRadius: 2, marginVertical: 8, width: 40 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  time: { fontSize: 12, color: Colors.textMuted, fontWeight: '600' },
  dots: { flexDirection: 'row', alignItems: 'center' },
  dot: {
    width: 22, height: 22, borderRadius: 11,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5,
  },
  dotIdle: { backgroundColor: Colors.bgMuted, borderColor: Colors.border },
  dotActive: { backgroundColor: Colors.info, borderColor: Colors.info },
  dotDone: { backgroundColor: Colors.info, borderColor: Colors.info, opacity: 0.5 },
  dotText: { fontSize: 10, fontWeight: '800', color: Colors.textSecondary },
  dotLine: { width: 10, height: 2, backgroundColor: Colors.border, marginHorizontal: 2 },
});
