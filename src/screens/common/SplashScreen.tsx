import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import Logo from '../../components/Logo';
import { Colors } from '../../theme/colors';

export default function SplashScreen() {
  return (
    <View style={styles.root}>
      <ActivityIndicator size="small" color={Colors.textMuted} style={{ marginBottom: 12 }} />
      <Logo size="lg" />
      <Text style={styles.tagline}>
        Système YNnovant d'Analyse et de Prévention{'\n'}pour la Salubrité Environnementale.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgScreen, alignItems: 'center', justifyContent: 'center', padding: 24 },
  tagline: {
    fontSize: 13, color: Colors.textSecondary, textAlign: 'center',
    marginTop: 14, lineHeight: 20, fontWeight: '600',
  },
});
