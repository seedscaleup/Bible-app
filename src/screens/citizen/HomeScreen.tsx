import React from 'react';
import { View, Text, StyleSheet, Pressable, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Screen from '../../components/Screen';
import { Colors } from '../../theme/colors';
import { useUserStore } from '../../store/useUserStore';
import { useReportsStore } from '../../store/useReportsStore';
import { TIPS } from '../../data/tips';

export default function CitizenHomeScreen() {
  const user = useUserStore((s) => s.user);
  const reports = useReportsStore((s) => s.reports);
  const nav = useNavigation<any>();

  const mine = reports.filter((r) => r.authorName === user?.name);
  const total = reports.length;
  const last = reports[0];
  const lastDate = last ? new Date(last.createdAt) : null;

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={22} color={Colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.hello}>Bon retour,</Text>
          <Text style={styles.name}>{user?.name ?? 'Citoyen'}</Text>
        </View>
        <View style={styles.headerIcons}>
          <Ionicons name="search" size={22} color={Colors.textSecondary} />
          <View style={styles.bell}>
            <Ionicons name="mail-outline" size={22} color={Colors.textSecondary} />
            <View style={styles.notifDot} />
          </View>
          <Ionicons name="location-outline" size={22} color={Colors.textSecondary} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Activités</Text>
      <View style={styles.activityRow}>
        <Pressable
          style={[styles.actionCard, { backgroundColor: Colors.primary }]}
          onPress={() => nav.navigate('NewReport')}
        >
          <View style={styles.plusBox}>
            <Ionicons name="add" size={28} color="#fff" />
          </View>
          <Text style={styles.actionLabel}>Nouveau{'\n'}Signalement</Text>
        </Pressable>
        <View style={styles.statBox}>
          <Text style={styles.statLabelTop}>Nombre de{'\n'}Signalements</Text>
          <Text style={styles.statValueLarge}>{total}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabelTop}>Dernier{'\n'}signalement</Text>
          <Text style={styles.statDate}>
            {lastDate
              ? lastDate.toLocaleDateString('fr-FR').replace(/\//g, ' / ')
              : '—'}
          </Text>
          <Text style={styles.statDate}>
            {lastDate ? `à ${lastDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}` : ''}
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Sensibilisations</Text>
      <FlatList
        data={TIPS}
        keyExtractor={(t) => t.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <Pressable
            style={[styles.tipCard, { backgroundColor: item.bgColor }]}
            onPress={() => nav.navigate('TipDetail', { id: item.id })}
          >
            <View style={styles.tipOverlay} />
            <Text style={styles.tipTitle}>{item.title}</Text>
          </Pressable>
        )}
      />

      <Text style={styles.meta}>{mine.length} signalement(s) à votre nom.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 18 },
  avatar: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center',
  },
  hello: { fontSize: 12, color: Colors.textMuted },
  name: { fontSize: 15, fontWeight: '800', color: Colors.textPrimary },
  headerIcons: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  bell: { position: 'relative' },
  notifDot: {
    position: 'absolute', top: -2, right: -2,
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: Colors.danger,
  },

  sectionTitle: { fontSize: 17, fontWeight: '800', color: Colors.textPrimary, marginBottom: 10, marginTop: 6 },

  activityRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  actionCard: {
    flex: 1, padding: 14, borderRadius: 12,
    justifyContent: 'space-between', minHeight: 120,
  },
  plusBox: {
    width: 36, height: 36, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.6)',
  },
  actionLabel: { color: '#fff', fontWeight: '800', fontSize: 13 },
  statBox: {
    flex: 1, padding: 14, borderRadius: 12,
    backgroundColor: Colors.secondaryLight, justifyContent: 'space-between', minHeight: 120,
  },
  statLabelTop: { fontSize: 11, color: Colors.textSecondary, fontWeight: '700' },
  statValueLarge: { fontSize: 32, fontWeight: '900', color: Colors.secondary },
  statDate: { fontSize: 13, fontWeight: '800', color: Colors.secondary },

  tipCard: {
    height: 140,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  tipOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  tipTitle: {
    color: '#fff', fontSize: 15, fontWeight: '800',
  },

  meta: { fontSize: 11, color: Colors.textMuted, marginTop: 10, textAlign: 'center' },
});
