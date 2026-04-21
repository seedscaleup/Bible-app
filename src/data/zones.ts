// Quartiers de Douala et zones de ramassage utilisés dans Synapse.

export type Zone = {
  id: string;
  name: string;
  district: string;
  bacs: number;
  alerts: number;
  // coordonnées normalisées (0..1) pour l'affichage carte schématique
  x: number;
  y: number;
};

export const ZONES: Zone[] = [
  { id: 'z1', name: 'Bonamoussadi (02)', district: 'Douala 5', bacs: 9, alerts: 91, x: 0.18, y: 0.32 },
  { id: 'z2', name: 'Bonamoussadi (04)', district: 'Douala 5', bacs: 3, alerts: 231, x: 0.25, y: 0.46 },
  { id: 'z3', name: 'Makepe (02)', district: 'Douala 5', bacs: 5, alerts: 36, x: 0.38, y: 0.28 },
  { id: 'z4', name: 'Makepe (04)', district: 'Douala 5', bacs: 5, alerts: 32, x: 0.42, y: 0.42 },
  { id: 'z5', name: 'Ndogbon (02)', district: 'Douala 3', bacs: 4, alerts: 58, x: 0.55, y: 0.38 },
  { id: 'z6', name: 'Bali (03)', district: 'Douala 1', bacs: 4, alerts: 58, x: 0.62, y: 0.54 },
  { id: 'z7', name: 'Bonapriso (05)', district: 'Douala 1', bacs: 6, alerts: 14, x: 0.72, y: 0.62 },
  { id: 'z8', name: 'Bonaberi (02)', district: 'Douala 4', bacs: 7, alerts: 41, x: 0.10, y: 0.68 },
  { id: 'z9', name: 'Ndogpassi (04)', district: 'Douala 3', bacs: 6, alerts: 135, x: 0.68, y: 0.30 },
  { id: 'z10', name: 'Yassa (07)', district: 'Douala 3', bacs: 3, alerts: 425, x: 0.82, y: 0.74 },
];

export const getZone = (id: string) => ZONES.find((z) => z.id === id);
