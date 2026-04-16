export type Gender = 'male' | 'female' | 'other';

export type FitnessGoal = 'muscle_gain' | 'weight_loss' | 'strength' | 'general_fitness';

export type FitnessLevel = 'beginner' | 'intermediate' | 'advanced';

export type MuscleGroup =
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'legs'
  | 'core'
  | 'glutes';

export type EquipmentType =
  | 'barbell'
  | 'dumbbell'
  | 'cable'
  | 'machine'
  | 'bodyweight'
  | 'kettlebell'
  | 'resistance_band';

export interface UserProfile {
  name: string;
  gender: Gender;
  age: number;
  height: number; // cm
  weight: number; // kg
  fitnessLevel: FitnessLevel;
  goals: FitnessGoal[];
  memberSince: string;
  streakDays: number;
  totalWorkouts: number;
  totalHours: number;
  personalRecords: number;
}

export interface LiftingNumbers {
  benchPress: number;
  squat: number;
  deadlift: number;
  overheadPress: number;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroups: MuscleGroup[];
  equipment: EquipmentType;
  sets: number;
  reps: string; // e.g. "8-10" or "12"
  weight?: number;
  restSeconds: number;
  notes?: string;
  demoUrl?: string;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  description: string;
  day: string;
  duration: number; // minutes
  exercises: Exercise[];
  muscleGroups: MuscleGroup[];
  difficulty: FitnessLevel;
  isAIGenerated: boolean;
  completedExercises: number;
}

export interface WorkoutLog {
  id: string;
  workoutPlanId: string;
  name: string;
  date: string;
  duration: number;
  totalVolume: number;
  exercises: ExerciseLog[];
}

export interface ExerciseLog {
  exerciseId: string;
  name: string;
  sets: SetLog[];
}

export interface SetLog {
  setNumber: number;
  weight: number;
  reps: number;
  isCompleted: boolean;
  isPR?: boolean;
}

export interface GymMachine {
  id: string;
  name: string;
  category: string;
  muscleGroups: MuscleGroup[];
  imageUrl?: string;
  scannedAt: string;
}

export interface Gym {
  id: string;
  name: string;
  address: string;
  machines: GymMachine[];
  isActive: boolean;
  scannedAt: string;
}

export interface WeeklyCheckIn {
  id: string;
  weekNumber: number;
  date: string;
  weight: number;
  accomplishments: string;
  struggles: string;
  energyLevel: number; // 1-10
  adherence: number; // percentage
}

export interface WearableDevice {
  id: string;
  name: string;
  type: 'whoop' | 'oura' | 'apple_watch';
  isConnected: boolean;
  lastSync?: string;
  iconName: string;
}

export interface HealthMetrics {
  heartRate: number;
  hrv: number;
  sleepHours: number;
  sleepScore: number;
  recoveryScore: number;
  steps: number;
  caloriesBurned: number;
  activeMinutes: number;
  readinessScore: number;
}

export interface WeeklyActivity {
  day: string;
  shortDay: string;
  hasWorkout: boolean;
  duration?: number;
}

export interface ProgressData {
  date: string;
  value: number;
}

export interface PersonalRecord {
  exercise: string;
  weight: number;
  date: string;
  previous: number;
}
