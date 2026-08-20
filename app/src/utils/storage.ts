import {
  DailyLog,
  WeeklyMatrixData,
  DisagreeableTask,
  WorryTransmutationItem,
  FearToCourageItem,
  SecretProjectGoal,
  UserSettings
} from '../types';

const STORAGE_KEYS = {
  DAILY_LOG: 'atkinson_daily_log_v1',
  WEEKLY_MATRIX: 'atkinson_weekly_matrix_v1',
  DISAGREEABLE_TASKS: 'atkinson_disagreeable_tasks_v1',
  WORRY_ITEMS: 'atkinson_worry_items_v1',
  FEAR_ITEMS: 'atkinson_fear_items_v1',
  SECRET_PROJECTS: 'atkinson_secret_projects_v1',
  SETTINGS: 'atkinson_settings_v1',
  ALL_DAILY_LOGS: 'atkinson_all_logs_v1'
};

export const getTodayKey = () => {
  const d = new Date();
  return d.toISOString().split('T')[0];
};

export const DEFAULT_SETTINGS: UserSettings = {
  userName: 'Maestro del Pensiero',
  hourlyChimeEnabled: true,
  audioEffectsEnabled: true,
  speechVoiceEnabled: true,
  language: 'it',
  theme: 'cosmic',
  planTier: 'Sovereign Master Pro'
};

export const INITIAL_WEEKLY_MATRIX: WeeklyMatrixData = {
  'L': { 1: true, 2: true, 3: true, 4: true, 5: true, 6: false, 7: true },
  'M': { 1: true, 2: true, 3: false, 4: true, 5: true, 6: true, 7: true },
  'Me': { 1: true, 2: false, 3: true, 4: true, 5: true, 6: true, 7: false },
  'G': { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true },
  'V': { 1: false, 2: true, 3: true, 4: false, 5: true, 6: true, 7: true },
  'S': { 1: true, 2: false, 3: true, 4: true, 5: true, 6: false, 7: true },
  'D': { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true }
};

export const INITIAL_DISAGREEABLE_TASKS: DisagreeableTask[] = [
  {
    id: 'dt-1',
    date: getTodayKey(),
    task: 'Completare l\'analisi tecnica e la documentazione complessa prima di controllare i social.',
    completed: true,
    performedWithJoy: true,
    notes: 'Eseguito subito con prontezza; la mente ha obbedito senza resistenze.'
  },
  {
    id: 'dt-2',
    date: getTodayKey(),
    task: 'Riordinare interamente l\'archivio fisico e digitale con gratitudine.',
    completed: false,
    performedWithJoy: false,
    notes: 'In programma per il pomeriggio.'
  }
];

export const INITIAL_WORRIES: WorryTransmutationItem[] = [
  {
    id: 'w-1',
    date: getTodayKey(),
    worry: 'Incertezza sulla crescita del progetto nei prossimi 6 mesi.',
    intenseDesire: 'Non sopporterò più questo dubbio: esigo un\'espansione esponenziale e clienti entusiasti!',
    oppositePositiveFocus: 'Visualizzo una trazione continua, maestria esecutiva e abbondanza di risorse.',
    actionPlan: [
      'Lanciare il prodotto oggi con focus totale sul valore utente',
      'Contattare 5 partner strategici con spirito di cooperazione',
      'Mantenere il silenzio operativo evitando discussioni sterili'
    ],
    status: 'transmuting'
  }
];

export const INITIAL_FEARS: FearToCourageItem[] = [
  {
    id: 'f-1',
    fear: 'Timore del giudizio altrui nel proporre una visione audace.',
    courageAffirmation: 'Sono pieno di Coraggio. Posso e Voglio esporre la mia opera con maestria regale.',
    actionToTake: 'Pubblicare l\'iniziativa senza cercare l\'approvazione dei curiosi.',
    actionTaken: true,
    date: getTodayKey()
  }
];

export const INITIAL_SECRET_PROJECTS: SecretProjectGoal[] = [
  {
    id: 'sp-1',
    title: 'Piattaforma di Autodominio & Crescita Esponenziale',
    description: 'Creazione del SaaS definitivo basato su "La Vibrazione del Pensiero" di Atkinson.',
    rulingPassion: 'Diventare il punto di riferimento per l\'applicazione scientifica del potere del pensiero.',
    subconsciousIntent: 'Prima di dormire: "La mia mente forgia soluzioni impeccabili ininterrottamente."',
    hoursWorkedInSilence: 14.5,
    isKeptSecret: true,
    createdAt: getTodayKey()
  }
];

export const loadStoredData = <T>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.error('Error loading data from localStorage', key, e);
    return fallback;
  }
};

export const saveStoredData = <T>(key: string, data: T): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('Error saving data to localStorage', key, e);
  }
};
