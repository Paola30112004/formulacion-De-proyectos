import { create } from 'zustand';

interface UserData {
  name: string;
  email: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  gender: 'male' | 'female' | 'other' | '';
  age: number;
  height: number | '';
  weight: number | '';
  goals: string[];
}

interface AppState {
  user: UserData;
  currentStep: number;
  isDarkMode: boolean;
  view: 'onboarding' | 'login';
  setUser: (data: Partial<UserData>) => void;
  setStep: (step: number) => void;
  setView: (view: 'onboarding' | 'login') => void;
  toggleDarkMode: () => void;
}

export const useStore = create<AppState>((set) => ({
  user: {
    name: '',
    email: '',
    level: 'beginner',
    gender: '',
    age: 25,
    height: '',
    weight: '',
    goals: [],
  },
  currentStep: 1,
  isDarkMode: true,
  view: 'onboarding',
  setUser: (data) => set((state) => ({ user: { ...state.user, ...data } })),
  setStep: (step) => set({ currentStep: step }),
  setView: (view) => set({ view }),
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
}));
