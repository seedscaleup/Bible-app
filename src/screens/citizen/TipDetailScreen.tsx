import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import Screen from '../../components/Screen';
import { Colors } from '../../theme/colors';
import { TIPS } from '../../data/tips';

export default function TipDetailScreen() {
  const nav = useNavigation<any>();
  const route = useRoute<any>();
  const tip = TIPS.find((t) => t.id === route.params?.id) ?? TIPS[0];

  return (
    <Screen>
      <Pressable onPress={() => nav.goBack()} style={styles.back}>
        <Ionicons name="arrow-back" size={24} color={Colors.primary} />
      </Pressable>
      <View style={[styles.banner, { backgroundColor: tip.bgColor }]}>
        <Text style={styles.bannerCategory}>{tip.category}</Text>
        <Text style={styles.bannerTitle}>{tip.title}</Text>
      </View>
      <Text style={styles.body}>{tip.body}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { marginBottom: 12 },
  banner: { padding: 18, borderRadius: 12, marginBottom: 18 },
  bannerCategory: { color: 'rgba(255,255,255,0.9)', fontSize: 11, fontWeight: '700', textTransform: 'uppercase' },
  bannerTitle: { color: '#fff', fontSize: 22, fontWeight: '900', marginTop: 6 },
  body: { fontSize: 15, lineHeight: 22, color: Colors.textSecondary },
});
