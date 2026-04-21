import { create } from 'zustand';
import { Mission } from '../types';
import { INITIAL_MISSIONS, TEAMS, MEMBERS } from '../data/mockData';

type State = {
  missions: Mission[];
  assignTeam: (missionId: string, teamId: string) => void;
  advanceStep: (missionId: string) => void;
  teams: typeof TEAMS;
  members: typeof MEMBERS;
};

export const useMissionsStore = create<State>((set, get) => ({
  missions: INITIAL_MISSIONS,
  teams: TEAMS,
  members: MEMBERS,

  assignTeam: (missionId, teamId) => {
    set({
      missions: get().missions.map((m) => (m.id === missionId ? { ...m, teamId } : m)),
    });
  },

  advanceStep: (missionId) => {
    set({
      missions: get().missions.map((m) => {
        if (m.id !== missionId) return m;
        const nextStep = Math.min(m.totalSteps, m.step + 1);
        const done = nextStep === m.totalSteps;
        return {
          ...m,
          step: nextStep,
          status: done ? 'termine' : 'en_cours',
        };
      }),
    });
  },
}));
