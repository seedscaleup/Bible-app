import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Colors, severityColor } from '../theme/colors';
import { ZONES } from '../data/zones';

type Props = {
  height?: number;
  onZonePress?: (zoneId: string) => void;
  highlightedId?: string;
};

// Rendu schématique de la carte de Douala — cercles proportionnels au
// nombre d'alertes, positionnés via coordonnées normalisées (0..1).
export default function MapView({ height = 360, onZonePress, highlightedId }: Props) {
  return (
    <View style={[styles.wrap, { height }]}>
      <View style={styles.grid} pointerEvents="none">
        {/* Routes stylisées */}
        <View style={[styles.road, { top: '30%', left: 0, right: 0, height: 2 }]} />
        <View style={[styles.road, { top: '55%', left: 0, right: 0, height: 2 }]} />
        <View style={[styles.road, { top: '75%', left: 0, right: 0, height: 2 }]} />
        <View style={[styles.road, { left: '25%', top: 0, bottom: 0, width: 2 }]} />
        <View style={[styles.road, { left: '55%', top: 0, bottom: 0, width: 2 }]} />
        <View style={[styles.road, { left: '80%', top: 0, bottom: 0, width: 2 }]} />
      </View>

      {ZONES.map((z) => {
        const size = Math.min(90, 30 + Math.round(z.alerts / 6));
        const color = severityColor(z.alerts);
        const active = highlightedId === z.id;
        return (
          <Pressable
            key={z.id}
            onPress={() => onZonePress?.(z.id)}
            style={[
              styles.hotspot,
              {
                width: size,
                height: size,
                borderRadius: size / 2,
                backgroundColor: color + '55',
                borderColor: color,
                borderWidth: active ? 3 : 1.5,
                left: `${z.x * 100}%`,
                top: `${z.y * 100}%`,
                marginLeft: -size / 2,
                marginTop: -size / 2,
              },
            ]}
          >
            <View style={[styles.hotspotDot, { backgroundColor: color }]} />
          </Pressable>
        );
      })}

      <View style={styles.scaleBar}>
        <Text style={styles.scaleText}>Carte de Douala — vue schématique</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: '#F0EFE9',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    position: 'relative',
  },
  grid: { ...StyleSheet.absoluteFillObject },
  road: { position: 'absolute', backgroundColor: '#E2E1DA' },
  hotspot: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hotspotDot: { width: 8, height: 8, borderRadius: 4 },
  scaleBar: {
    position: 'absolute',
    bottom: 8, left: 8,
    paddingHorizontal: 8, paddingVertical: 4,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 6,
  },
  scaleText: { fontSize: 10, color: Colors.textMuted, fontWeight: '600' },
});
