export type DayOfWeek = 'L' | 'M' | 'Me' | 'G' | 'V' | 'S' | 'D';

export interface DailyTechniqueProgress {
  techniqueId: number;
  completed: boolean;
  notes?: string;
  count?: number; // for hourly affirmations or breath sessions
}

export interface WeeklyMatrixData {
  [day: string]: {
    [techniqueId: number]: boolean;
  };
}

export interface TechniqueInfo {
  id: number;
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  keyAffirmation: string;
  keyAffirmationEn: string;
  practicalExercise: string;
  finalObjective: string;
  description: string;
  instructions: string[];
  quote: string;
  color: string;
  accentBg: string;
  iconName: string;
}

export interface DisagreeableTask {
  id: string;
  date: string;
  task: string;
  completed: boolean;
  performedWithJoy: boolean;
  notes: string;
}

export interface WorryTransmutationItem {
  id: string;
  date: string;
  worry: string;
  intenseDesire: string;
  oppositePositiveFocus: string;
  actionPlan: string[];
  status: 'worrying' | 'transmuting' | 'resolved';
}

export interface FearToCourageItem {
  id: string;
  fear: string;
  courageAffirmation: string;
  actionToTake: string;
  actionTaken: boolean;
  date: string;
}

export interface SecretProjectGoal {
  id: string;
  title: string;
  description: string;
  rulingPassion: string;
  subconsciousIntent: string;
  hoursWorkedInSilence: number;
  isKeptSecret: boolean;
  createdAt: string;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  frequencyHz: number; // 0 - 100
  mood: 'sovereign' | 'energized' | 'calm' | 'neutral' | 'struggling';
  hourlyAliveCount: number;
  hourlyRealSelfCount: number;
  techniquesCompleted: number[];
  notes: string;
  eveningReflection: string;
}

export interface UserSettings {
  userName: string;
  hourlyChimeEnabled: boolean;
  audioEffectsEnabled: boolean;
  speechVoiceEnabled: boolean;
  language: 'it' | 'en';
  theme: 'cosmic' | 'emerald' | 'gold';
  planTier: 'Free Seeker' | 'Sovereign Master Pro';
}
