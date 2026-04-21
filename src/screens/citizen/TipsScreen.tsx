import React from 'react';
import { View, Text, StyleSheet, Pressable, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Screen from '../../components/Screen';
import { Colors } from '../../theme/colors';
import { TIPS } from '../../data/tips';

export default function TipsScreen() {
  const nav = useNavigation<any>();
  return (
    <Screen>
      <Text style={styles.title}>Sensibilisation</Text>
      <Text style={styles.subtitle}>Astuces et campagnes pour un quartier plus propre</Text>
      <FlatList
        data={TIPS}
        keyExtractor={(t) => t.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <Pressable
            style={[styles.card, { backgroundColor: item.bgColor }]}
            onPress={() => nav.navigate('TipDetail', { id: item.id })}
          >
            <View style={styles.categoryPill}>
              <Text style={styles.categoryText}>{item.category}</Text>
            </View>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardExcerpt}>{item.excerpt}</Text>
          </Pressable>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '900', color: Colors.textPrimary },
  subtitle: { fontSize: 13, color: Colors.textMuted, marginTop: 4, marginBottom: 18 },
  card: { borderRadius: 12, padding: 16, marginBottom: 12, minHeight: 140, justifyContent: 'flex-end' },
  categoryPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10, paddingVertical: 4,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 20,
    marginBottom: 10,
  },
  categoryText: { color: '#fff', fontSize: 10, fontWeight: '800', textTransform: 'uppercase' },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: '800' },
  cardExcerpt: { color: 'rgba(255,255,255,0.9)', fontSize: 12, marginTop: 4 },
});
