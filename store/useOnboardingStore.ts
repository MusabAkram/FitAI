import { create } from 'zustand';
import type { Gender, FitnessGoal, FitnessLevel } from '@/types';

interface OnboardingState {
  gender: Gender | null;
  age: number;
  height: number;
  weight: number;
  fitnessLevel: FitnessLevel | null;
  goals: FitnessGoal[];
  benchPress: number;
  squat: number;
  deadlift: number;
  overheadPress: number;
  isOnboardingComplete: boolean;

  setGender: (gender: Gender) => void;
  setAge: (age: number) => void;
  setHeight: (height: number) => void;
  setWeight: (weight: number) => void;
  setFitnessLevel: (level: FitnessLevel) => void;
  toggleGoal: (goal: FitnessGoal) => void;
  setLiftingNumber: (lift: 'benchPress' | 'squat' | 'deadlift' | 'overheadPress', value: number) => void;
  completeOnboarding: () => void;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  gender: null,
  age: 25,
  height: 175,
  weight: 75,
  fitnessLevel: null,
  goals: [],
  benchPress: 0,
  squat: 0,
  deadlift: 0,
  overheadPress: 0,
  isOnboardingComplete: false,

  setGender: (gender) => set({ gender }),
  setAge: (age) => set({ age }),
  setHeight: (height) => set({ height }),
  setWeight: (weight) => set({ weight }),
  setFitnessLevel: (level) => set({ fitnessLevel: level }),
  toggleGoal: (goal) =>
    set((state) => ({
      goals: state.goals.includes(goal)
        ? state.goals.filter((g) => g !== goal)
        : [...state.goals, goal],
    })),
  setLiftingNumber: (lift, value) => set({ [lift]: value }),
  completeOnboarding: () => set({ isOnboardingComplete: true }),
}));
