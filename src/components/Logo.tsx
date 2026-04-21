import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';

type Props = {
  size?: 'sm' | 'md' | 'lg';
};

export default function Logo({ size = 'md' }: Props) {
  const fontSize = size === 'lg' ? 40 : size === 'sm' ? 20 : 28;
  return (
    <View style={styles.row}>
      <Text style={[styles.orange, { fontSize }]}>SYNAP</Text>
      <Text style={[styles.green, { fontSize }]}>SE</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  orange: { color: Colors.primary, fontWeight: '900', letterSpacing: 1 },
  green: { color: Colors.secondary, fontWeight: '900', letterSpacing: 1 },
});
