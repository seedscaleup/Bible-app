import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Screen from '../../components/Screen';
import Button from '../../components/Button';
import { Colors } from '../../theme/colors';
import { useReportsStore } from '../../store/useReportsStore';
import { useUserStore } from '../../store/useUserStore';
import { ZONES } from '../../data/zones';

export default function NewReportScreen() {
  const nav = useNavigation<any>();
  const addReport = useReportsStore((s) => s.addReport);
  const user = useUserStore((s) => s.user);

  const [comment, setComment] = useState('');
  const [zoneId, setZoneId] = useState<string>(ZONES[0].id);
  const [submitting, setSubmitting] = useState(false);
  const [photoSet, setPhotoSet] = useState(true);

  const zone = ZONES.find((z) => z.id === zoneId)!;

  const submit = async () => {
    if (!photoSet) {
      Alert.alert('Photo requise', 'Veuillez ajouter une photo du signalement.');
      return;
    }
    setSubmitting(true);
    await addReport({
      authorName: user?.name ?? 'Anonyme',
      location: `${zone.name} — ${zone.district}`,
      zoneId,
      comment,
      severity: 'medium',
    });
    setSubmitting(false);
    nav.navigate('ReportSuccess');
  };

  return (
    <Screen>
      <View style={styles.topBar}>
        <Pressable onPress={() => nav.goBack()}>
          <Ionicons name="arrow-back" size={26} color={Colors.primary} />
        </Pressable>
        <Pressable onPress={() => nav.goBack()}>
          <Ionicons name="close" size={26} color={Colors.primary} />
        </Pressable>
      </View>

      <Text style={styles.title}>Nouveau signalement</Text>
      <Text style={styles.subtitle}>Veuillez entrer les informations du dépôt</Text>

      <Text style={styles.label}>
        Photo du signalement<Text style={styles.req}>*</Text>
      </Text>
      <View style={styles.photoBox}>
        {photoSet ? (
          <View style={styles.photoPlaceholder}>
            <Ionicons name="image" size={60} color={Colors.textMuted} />
            <Text style={styles.photoPlaceholderText}>Photo capturée</Text>
          </View>
        ) : (
          <View style={styles.photoPlaceholder}>
            <Ionicons name="camera" size={40} color={Colors.textMuted} />
            <Text style={styles.photoPlaceholderText}>Aucune photo</Text>
          </View>
        )}
      </View>
      <Pressable style={styles.changePhoto} onPress={() => setPhotoSet(true)}>
        <Ionicons name="camera" size={18} color={Colors.primary} />
        <Text style={styles.changePhotoText}>Changer de photo</Text>
      </Pressable>

      <Text style={styles.label}>
        Lieu du signalement <Text style={styles.muted}>(automatique)</Text>:<Text style={styles.req}>*</Text>
      </Text>
      <View style={styles.locationBox}>
        <Text style={styles.locationText}>{zone.name} — {zone.district}</Text>
      </View>

      <Text style={styles.label}>Commentaire :</Text>
      <TextInput
        style={styles.textarea}
        placeholder="Laisser un commentaire"
        placeholderTextColor={Colors.textMuted}
        multiline
        value={comment}
        onChangeText={setComment}
      />

      <Text style={[styles.label, { marginTop: 16 }]}>Zone</Text>
      <View style={styles.zonePicker}>
        {ZONES.slice(0, 6).map((z) => (
          <Pressable
            key={z.id}
            onPress={() => setZoneId(z.id)}
            style={[styles.zoneChip, zoneId === z.id && styles.zoneChipActive]}
          >
            <Text style={[styles.zoneChipText, zoneId === z.id && styles.zoneChipTextActive]}>
              {z.name}
            </Text>
          </Pressable>
        ))}
      </View>

      <Button label="Signaler" onPress={submit} loading={submitting} style={{ marginTop: 24 }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  title: { fontSize: 26, fontWeight: '900', color: Colors.textPrimary },
  subtitle: { fontSize: 13, color: Colors.textMuted, marginTop: 4, marginBottom: 20 },
  label: { fontSize: 13, fontWeight: '700', color: Colors.textPrimary, marginBottom: 8 },
  req: { color: Colors.danger },
  muted: { color: Colors.textMuted, fontWeight: '400' },

  photoBox: {
    backgroundColor: Colors.bgMuted,
    borderRadius: 10, height: 160, overflow: 'hidden',
    borderWidth: 1, borderColor: Colors.border,
  },
  photoPlaceholder: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6 },
  photoPlaceholderText: { fontSize: 12, color: Colors.textMuted, fontWeight: '600' },
  changePhoto: {
    flexDirection: 'row', gap: 6, alignItems: 'center',
    marginTop: 8, marginBottom: 16,
  },
  changePhotoText: { color: Colors.primary, fontWeight: '700', fontSize: 13 },

  locationBox: {
    backgroundColor: Colors.bgMuted,
    padding: 14, borderRadius: 10,
    borderWidth: 1, borderColor: Colors.border,
    marginBottom: 16,
  },
  locationText: { fontSize: 13, color: Colors.textPrimary },

  textarea: {
    backgroundColor: Colors.bgMuted,
    borderWidth: 1, borderColor: Colors.border,
    borderRadius: 10, padding: 14, minHeight: 100,
    textAlignVertical: 'top', fontSize: 14,
    color: Colors.textPrimary,
  },

  zonePicker: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  zoneChip: {
    paddingHorizontal: 12, paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.bgMuted,
    borderWidth: 1, borderColor: Colors.border,
  },
  zoneChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  zoneChipText: { fontSize: 12, fontWeight: '700', color: Colors.textSecondary },
  zoneChipTextActive: { color: '#fff' },
});
