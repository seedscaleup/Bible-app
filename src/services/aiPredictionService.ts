// Prédictions d'accumulation et optimisation d'itinéraires.
// Stub déterministe, conçu pour être remplacé par un appel Claude / modèle côté serveur.

import { ZONES, Zone } from '../data/zones';
import { Mission } from '../types';

export type Prediction = {
  zoneId: string;
  zoneName: string;
  expectedAlerts24h: number;
  confidence: number; // 0..1
  recommendation: string;
};

export function predictAccumulation(alertsByZone: Record<string, number>): Prediction[] {
  return ZONES.map((z) => {
    const recent = alertsByZone[z.id] ?? 0;
    // Heuristique : tendance = base + signalements récents pondérés.
    const base = Math.round(z.alerts * 0.04);
    const expected = base + Math.round(recent * 1.5);
    const confidence = Math.min(0.95, 0.55 + recent * 0.05);

    let recommendation = 'Surveiller';
    if (expected > 40) recommendation = 'Planifier un ramassage prioritaire';
    else if (expected > 20) recommendation = 'Programmer sous 24 h';
    else if (expected > 10) recommendation = 'Passage régulier suffisant';

    return {
      zoneId: z.id,
      zoneName: z.name,
      expectedAlerts24h: expected,
      confidence,
      recommendation,
    };
  }).sort((a, b) => b.expectedAlerts24h - a.expectedAlerts24h);
}

// Optimisation naïve d'itinéraire : plus court chemin glouton à partir du
// premier point. Limite à 4 points d'arrêt conformément à la spec produit.
export function optimizeRoute(startZoneId: string, candidates: Zone[], maxStops = 4): Zone[] {
  const all = [...candidates];
  const start = all.find((z) => z.id === startZoneId) ?? all[0];
  if (!start) return [];
  const route: Zone[] = [start];
  let remaining = all.filter((z) => z.id !== start.id);

  while (route.length < maxStops && remaining.length > 0) {
    const last = route[route.length - 1];
    remaining.sort((a, b) => dist(last, a) - dist(last, b));
    route.push(remaining[0]);
    remaining = remaining.slice(1);
  }
  return route;
}

const dist = (a: Zone, b: Zone) => Math.hypot(a.x - b.x, a.y - b.y);

export function suggestMissionForPrediction(p: Prediction): Partial<Mission> {
  return {
    code: `R-${p.zoneName}`,
    zoneId: p.zoneId,
    status: 'en_attente',
    step: 1,
    totalSteps: 5,
    durationMinutes: 0,
  };
}
