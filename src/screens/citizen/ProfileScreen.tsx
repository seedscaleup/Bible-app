import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/Screen';
import Button from '../../components/Button';
import { Colors } from '../../theme/colors';
import { useUserStore } from '../../store/useUserStore';
import { useReportsStore } from '../../store/useReportsStore';
import { UserRole } from '../../types';

export default function CitizenProfileScreen() {
  const user = useUserStore((s) => s.user);
  const logout = useUserStore((s) => s.logout);
  const switchRole = useUserStore((s) => s.switchRole);
  const reports = useReportsStore((s) => s.reports);
  const mine = reports.filter((r) => r.authorName === user?.name);

  const ROLES: { value: UserRole; label: string }[] = [
    { value: 'citoyen', label: 'Citoyen' },
    { value: 'agent', label: 'Agent / Ramasseur' },
    { value: 'chef', label: "Chef d'équipe" },
    { value: 'superviseur', label: 'Superviseur (web)' },
  ];

  return (
    <Screen>
      <Text style={styles.title}>Profil</Text>

      <View style={styles.card}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={28} color={Colors.primary} />
        </View>
        <Text style={styles.name}>{user?.name ?? 'Anonyme'}</Text>
        <Text style={styles.role}>{user?.role ?? 'citoyen'}</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{mine.length}</Text>
          <Text style={styles.statLabel}>Signalements</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{mine.filter((r) => r.status === 'resolu').length}</Text>
          <Text style={styles.statLabel}>Résolus</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{mine.filter((r) => r.status === 'en_cours').length}</Text>
          <Text style={styles.statLabel}>En cours</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Changer de rôle (démo)</Text>
      {ROLES.map((r) => (
        <Pressable
          key={r.value}
          onPress={() => switchRole(r.value)}
          style={[styles.roleRow, user?.role === r.value && styles.roleRowActive]}
        >
          <Text style={[styles.roleText, user?.role === r.value && { color: Colors.primary }]}>
            {r.label}
          </Text>
          {user?.role === r.value ? <Ionicons name="checkmark" size={18} color={Colors.primary} /> : null}
        </Pressable>
      ))}

      <Button label="Se déconnecter" variant="ghost" onPress={logout} style={{ marginTop: 20 }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '900', color: Colors.textPrimary, marginBottom: 16 },
  card: {
    backgroundColor: Colors.bgCard,
    borderWidth: 1, borderColor: Colors.border,
    padding: 20, borderRadius: 12,
    alignItems: 'center', marginBottom: 16,
  },
  avatar: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 12,
  },
  name: { fontSize: 18, fontWeight: '800', color: Colors.textPrimary },
  role: { fontSize: 12, color: Colors.textMuted, textTransform: 'uppercase', marginTop: 2 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  stat: {
    flex: 1, padding: 14,
    backgroundColor: Colors.secondaryLight, borderRadius: 10,
    alignItems: 'center',
  },
  statValue: { fontSize: 22, fontWeight: '900', color: Colors.secondary },
  statLabel: { fontSize: 11, color: Colors.textSecondary, fontWeight: '600', marginTop: 2 },

  sectionTitle: { fontSize: 14, fontWeight: '800', color: Colors.textPrimary, marginBottom: 8, marginTop: 8 },
  roleRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 14, borderRadius: 10,
    backgroundColor: Colors.bgCard,
    borderWidth: 1, borderColor: Colors.border,
    marginBottom: 6,
  },
  roleRowActive: { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  roleText: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
});
