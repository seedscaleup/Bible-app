import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/Screen';
import Logo from '../../components/Logo';
import Button from '../../components/Button';
import { Colors } from '../../theme/colors';
import { useUserStore } from '../../store/useUserStore';
import { UserRole } from '../../types';

const ROLES: { value: UserRole; label: string; description: string; icon: any; module: string }[] = [
  { value: 'citoyen', label: 'Citoyen', description: 'Signaler des dépôts', icon: 'person-outline', module: 'Mobile' },
  { value: 'agent', label: 'Ramasseur', description: 'Suivre les missions', icon: 'walk-outline', module: 'Mobile' },
  { value: 'chef', label: "Chef d'équipe", description: 'Coordonner le terrain', icon: 'ribbon-outline', module: 'Mobile' },
  { value: 'superviseur', label: 'Superviseur', description: 'Piloter la ville', icon: 'analytics-outline', module: 'Web' },
];

export default function LoginScreen() {
  const login = useUserStore((s) => s.login);
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('citoyen');

  const submit = () => {
    const finalName = name.trim() || defaultName(role);
    login(finalName, role);
  };

  return (
    <Screen>
      <View style={styles.logoWrap}>
        <Logo size="lg" />
        <Text style={styles.tagline}>Gestion intelligente des déchets urbains</Text>
      </View>

      <Text style={styles.label}>Nom complet</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="ex: ABENA Jules P."
        placeholderTextColor={Colors.textMuted}
      />

      <Text style={[styles.label, { marginTop: 20 }]}>Choisir un rôle</Text>
      <View style={styles.roleGrid}>
        {ROLES.map((r) => {
          const active = role === r.value;
          return (
            <Pressable
              key={r.value}
              onPress={() => setRole(r.value)}
              style={[styles.roleCard, active && styles.roleCardActive]}
            >
              <View style={[styles.roleIcon, active && { backgroundColor: Colors.primary }]}>
                <Ionicons name={r.icon} size={22} color={active ? '#fff' : Colors.primary} />
              </View>
              <Text style={[styles.roleName, active && { color: Colors.primary }]}>{r.label}</Text>
              <Text style={styles.roleDesc}>{r.description}</Text>
              <View style={styles.moduleTag}>
                <Text style={styles.moduleText}>{r.module}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <Button label="Entrer" onPress={submit} style={{ marginTop: 28 }} />
      <Text style={styles.hint}>
        Mode démo — la connexion est simulée localement.
      </Text>
    </Screen>
  );
}

function defaultName(role: UserRole) {
  if (role === 'superviseur') return 'Richard EBODE';
  if (role === 'chef') return 'Narcisse OMBGA';
  if (role === 'agent') return 'Jules ABENA';
  return 'ABENA Jules P.';
}

const styles = StyleSheet.create({
  logoWrap: { alignItems: 'center', marginBottom: 24, marginTop: 6 },
  tagline: { fontSize: 12, color: Colors.textMuted, marginTop: 6 },
  label: { fontSize: 13, fontWeight: '800', color: Colors.textPrimary, marginBottom: 8 },
  input: {
    backgroundColor: Colors.bgMuted,
    borderWidth: 1, borderColor: Colors.border,
    borderRadius: 10, padding: 14,
    fontSize: 14, color: Colors.textPrimary,
  },
  roleGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  roleCard: {
    width: '48%',
    backgroundColor: Colors.bgCard,
    borderWidth: 1, borderColor: Colors.border,
    borderRadius: 10, padding: 14,
    position: 'relative',
  },
  roleCardActive: { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  roleIcon: {
    width: 40, height: 40, borderRadius: 8,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  roleName: { fontSize: 14, fontWeight: '800', color: Colors.textPrimary },
  roleDesc: { fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  moduleTag: {
    position: 'absolute', top: 10, right: 10,
    backgroundColor: Colors.secondaryLight, paddingHorizontal: 6, paddingVertical: 2,
    borderRadius: 4,
  },
  moduleText: { fontSize: 9, fontWeight: '800', color: Colors.secondary, textTransform: 'uppercase' },
  hint: { fontSize: 11, color: Colors.textMuted, textAlign: 'center', marginTop: 14 },
});
