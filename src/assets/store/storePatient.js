import { create } from 'zustand';

export const usePatientStore = create((set) => ({
  currentPatient: null,
  setCurrentPatient: (patient) => set({ currentPatient: patient }),
  clearCurrentPatient: () => set({ currentPatient: null }),
}));