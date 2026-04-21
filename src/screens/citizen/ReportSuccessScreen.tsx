import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/colors';

export default function ReportSuccessScreen() {
  const nav = useNavigation<any>();
  return (
    <View style={styles.root}>
      <View style={styles.card}>
        <Pressable style={styles.close} onPress={() => nav.navigate('CitizenTabs')}>
          <Ionicons name="close" size={22} color={Colors.primary} />
        </Pressable>
        <View style={styles.badge}>
          <Ionicons name="checkmark" size={48} color="#fff" />
        </View>
        <Text style={styles.title}>Signalement</Text>
        <Text style={styles.title}>effectué</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    width: '100%', maxWidth: 340,
    backgroundColor: Colors.bgCard,
    borderRadius: 14,
    padding: 28,
    alignItems: 'center',
  },
  close: { position: 'absolute', top: 12, right: 12 },
  badge: {
    width: 92, height: 92, borderRadius: 46,
    backgroundColor: Colors.secondary,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 16,
    // Badge en étoile approximé : pas de SVG requis, on reste sobre.
  },
  title: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary },
});
