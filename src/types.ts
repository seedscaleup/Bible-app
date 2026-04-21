// Types partagés de l'application Synapse.

export type UserRole = 'citoyen' | 'agent' | 'chef' | 'superviseur';

export type User = {
  id: string;
  name: string;
  role: UserRole;
  email?: string;
  phone?: string;
};

export type ReportStatus = 'en_attente' | 'en_cours' | 'resolu';
export type ReportSeverity = 'low' | 'medium' | 'high' | 'critical';

export type Report = {
  id: string;
  authorName: string;
  location: string;
  zoneId: string;
  comment: string;
  photoUri?: string;
  createdAt: string;
  status: ReportStatus;
  severity: ReportSeverity;
};

export type MissionStatus = 'en_attente' | 'en_cours' | 'termine';

export type Mission = {
  id: string;
  code: string;           // ex. "R-Bonapriso (05)"
  zoneId: string;
  teamId: string;
  status: MissionStatus;
  step: number;           // étape actuelle
  totalSteps: number;     // nombre d'étapes (3 ou 4 max + retour)
  durationMinutes: number;
};

export type TeamMember = {
  id: string;
  name: string;
  role: 'chef' | 'chauffeur' | 'ramasseur' | 'superviseur';
  avatarColor?: string;
};

export type Team = {
  id: string;
  name: string;
  leaderId: string;
  memberIds: string[];
  vehicle: string;
};
