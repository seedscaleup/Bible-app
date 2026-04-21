import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/Screen';
import MissionCard from '../../components/MissionCard';
import Button from '../../components/Button';
import { Colors } from '../../theme/colors';
import { useMissionsStore } from '../../store/useMissionsStore';
import { ZONES } from '../../data/zones';
import { optimizeRoute } from '../../services/aiPredictionService';

export default function MissionsScreen() {
  const missions = useMissionsStore((s) => s.missions);
  const teams = useMissionsStore((s) => s.teams);
  const assignTeam = useMissionsStore((s) => s.assignTeam);
  const advanceStep = useMissionsStore((s) => s.advanceStep);

  const handleAssign = (missionId: string) => {
    Alert.alert(
      'Affecter une équipe',
      'Choisissez une équipe :',
      teams.map((t) => ({
        text: `${t.name} (${t.vehicle})`,
        onPress: () => assignTeam(missionId, t.id),
      })),
    );
  };

  const handleAdvance = (missionId: string) => advanceStep(missionId);

  const route = optimizeRoute('z2', ZONES, 4);

  return (
    <Screen>
      <Text style={styles.title}>Missions de ramassage</Text>
      <Text style={styles.subtitle}>Affectez les équipes et suivez la progression</Text>

      <View style={styles.routeCard}>
        <View style={styles.routeHeader}>
          <Ionicons name="navigate" size={18} color={Colors.primary} />
          <Text style={styles.routeTitle}>Itinéraire optimisé (plus court chemin)</Text>
        </View>
        <View style={styles.routeSteps}>
          {route.map((z, i) => (
            <React.Fragment key={z.id}>
              <View style={styles.routeStep}>
                <View style={styles.routeDot}><Text style={styles.routeDotText}>{i + 1}</Text></View>
                <Text style={styles.routeStepText}>{z.name}</Text>
              </View>
              {i < route.length - 1 ? <Ionicons name="arrow-forward" size={14} color={Colors.textMuted} /> : null}
            </React.Fragment>
          ))}
        </View>
      </View>

      <FlatList
        data={missions}
        keyExtractor={(m) => m.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 4 }}>
            <MissionCard mission={item} />
            <View style={styles.actions}>
              <Pressable style={styles.actionBtn} onPress={() => handleAssign(item.id)}>
                <Ionicons name="people" size={14} color={Colors.primary} />
                <Text style={styles.actionText}>Affecter</Text>
              </Pressable>
              {item.status !== 'termine' ? (
                <Pressable style={styles.actionBtn} onPress={() => handleAdvance(item.id)}>
                  <Ionicons name="play-forward" size={14} color={Colors.secondary} />
                  <Text style={[styles.actionText, { color: Colors.secondary }]}>Étape suivante</Text>
                </Pressable>
              ) : null}
            </View>
          </View>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '900', color: Colors.textPrimary },
  subtitle: { fontSize: 13, color: Colors.textMuted, marginTop: 4, marginBottom: 18 },
  routeCard: {
    backgroundColor: Colors.primaryLight,
    padding: 14, borderRadius: 12,
    marginBottom: 18,
    borderWidth: 1, borderColor: Colors.primary,
  },
  routeHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  routeTitle: { fontSize: 13, fontWeight: '800', color: Colors.primaryDark },
  routeSteps: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  routeStep: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  routeDot: {
    width: 22, height: 22, borderRadius: 11,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  routeDotText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  routeStepText: { fontSize: 12, fontWeight: '700', color: Colors.textPrimary },
  actions: { flexDirection: 'row', gap: 8, marginTop: -6, marginBottom: 10, marginLeft: 4 },
  actionBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingVertical: 6, paddingHorizontal: 10,
    backgroundColor: Colors.bgMuted, borderRadius: 20,
  },
  actionText: { fontSize: 11, fontWeight: '700', color: Colors.primary },
});
