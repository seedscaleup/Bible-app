import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/Screen';
import { Colors } from '../../theme/colors';
import { useMissionsStore } from '../../store/useMissionsStore';

export default function TeamsScreen() {
  const teams = useMissionsStore((s) => s.teams);
  const members = useMissionsStore((s) => s.members);
  const missions = useMissionsStore((s) => s.missions);

  return (
    <Screen>
      <Text style={styles.title}>Équipes</Text>
      <Text style={styles.subtitle}>Composition et affectations en cours</Text>

      <FlatList
        data={teams}
        keyExtractor={(t) => t.id}
        scrollEnabled={false}
        renderItem={({ item }) => {
          const leader = members.find((m) => m.id === item.leaderId);
          const others = item.memberIds
            .filter((id) => id !== item.leaderId)
            .map((id) => members.find((m) => m.id === id))
            .filter(Boolean);
          const assigned = missions.filter((m) => m.teamId === item.id);
          return (
            <View style={styles.card}>
              <View style={styles.cardHead}>
                <Text style={styles.teamName}>{item.name}</Text>
                <View style={styles.vehiclePill}>
                  <Ionicons name="car" size={12} color={Colors.textSecondary} />
                  <Text style={styles.vehicleText}>{item.vehicle}</Text>
                </View>
              </View>
              <Row icon="ribbon" label="Chef d'équipe" value={leader?.name ?? '—'} />
              <Row
                icon="people"
                label="Membres"
                value={others.map((m) => `${m!.name} (${m!.role})`).join(', ')}
              />
              <Row
                icon="clipboard"
                label="Missions affectées"
                value={assigned.length > 0 ? assigned.map((a) => a.code).join(', ') : 'Aucune'}
              />
            </View>
          );
        }}
      />
    </Screen>
  );
}

function Row({ icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Ionicons name={icon} size={14} color={Colors.textMuted} />
      <Text style={styles.label}>{label} :</Text>
      <Text style={styles.value} numberOfLines={2}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '900', color: Colors.textPrimary },
  subtitle: { fontSize: 13, color: Colors.textMuted, marginTop: 4, marginBottom: 18 },
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: 12, padding: 14,
    marginBottom: 12,
    borderWidth: 1, borderColor: Colors.border,
  },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  teamName: { fontSize: 16, fontWeight: '900', color: Colors.textPrimary },
  vehiclePill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: Colors.bgMuted, paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: 20,
  },
  vehicleText: { fontSize: 11, fontWeight: '700', color: Colors.textSecondary },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 6, marginTop: 6 },
  label: { fontSize: 12, color: Colors.textMuted, fontWeight: '700', minWidth: 130 },
  value: { fontSize: 12, color: Colors.textPrimary, flex: 1 },
});
