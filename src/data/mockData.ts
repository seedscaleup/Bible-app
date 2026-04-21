// Données initiales pour les stores : signalements, missions, équipes.

import { Report, Mission, Team, TeamMember } from '../types';

export const MEMBERS: TeamMember[] = [
  { id: 'm1', name: 'Narcisse OMBGA', role: 'chef' },
  { id: 'm2', name: 'Paul BIYA', role: 'chauffeur' },
  { id: 'm3', name: 'Jules ABENA', role: 'ramasseur' },
  { id: 'm4', name: 'Claire ELLA', role: 'ramasseur' },
  { id: 'm5', name: 'Pierre NKOMO', role: 'ramasseur' },
  { id: 'm6', name: 'Marie ETUNDI', role: 'ramasseur' },
];

export const TEAMS: Team[] = [
  { id: 'T01', name: 'Équipe Alpha', leaderId: 'm1', memberIds: ['m1', 'm2', 'm3', 'm4'], vehicle: 'CM-0142-DL' },
  { id: 'T02', name: 'Équipe Beta', leaderId: 'm1', memberIds: ['m1', 'm2', 'm5', 'm6'], vehicle: 'CM-0187-DL' },
  { id: 'T03', name: 'Équipe Gamma', leaderId: 'm1', memberIds: ['m1', 'm3', 'm5'], vehicle: 'CM-0203-DL' },
];

export const INITIAL_REPORTS: Report[] = [
  {
    id: 'r1',
    authorName: 'ABENA Jules P.',
    location: 'Bonamoussadi - rue 12943',
    zoneId: 'z2',
    comment: 'Dépôt sauvage en bordure de rue depuis plusieurs jours.',
    createdAt: new Date('2025-02-14T13:46:00').toISOString(),
    status: 'en_attente',
    severity: 'high',
  },
  {
    id: 'r2',
    authorName: 'ABENA Jules P.',
    location: 'Makepe - carrefour Tradex',
    zoneId: 'z3',
    comment: 'Les bacs débordent, odeurs fortes.',
    createdAt: new Date('2025-02-13T09:20:00').toISOString(),
    status: 'en_cours',
    severity: 'medium',
  },
  {
    id: 'r3',
    authorName: 'Marie ETUNDI',
    location: 'Yassa - rue des manguiers',
    zoneId: 'z10',
    comment: 'Accumulation importante près du marché.',
    createdAt: new Date('2025-02-12T17:10:00').toISOString(),
    status: 'resolu',
    severity: 'critical',
  },
];

export const INITIAL_MISSIONS: Mission[] = [
  {
    id: '14356',
    code: 'R-Bonapriso (05)',
    zoneId: 'z7',
    teamId: 'T01',
    status: 'en_cours',
    step: 1,
    totalSteps: 5,
    durationMinutes: 14,
  },
  {
    id: '14357',
    code: 'R-Bali (02)',
    zoneId: 'z6',
    teamId: 'T02',
    status: 'en_cours',
    step: 1,
    totalSteps: 5,
    durationMinutes: 30,
  },
  {
    id: '14358',
    code: 'R-Ndogpassi (04)',
    zoneId: 'z9',
    teamId: 'T03',
    status: 'en_cours',
    step: 2,
    totalSteps: 5,
    durationMinutes: 95,
  },
  {
    id: '14359',
    code: 'R-Bonaberi (02)',
    zoneId: 'z8',
    teamId: 'T01',
    status: 'en_cours',
    step: 1,
    totalSteps: 5,
    durationMinutes: 41,
  },
  {
    id: '14360',
    code: 'R-Yassa (07)',
    zoneId: 'z10',
    teamId: 'T02',
    status: 'en_attente',
    step: 1,
    totalSteps: 5,
    durationMinutes: 0,
  },
  {
    id: '14361',
    code: 'R-Bonamoussadi (02)',
    zoneId: 'z1',
    teamId: 'T03',
    status: 'en_attente',
    step: 1,
    totalSteps: 5,
    durationMinutes: 0,
  },
];
