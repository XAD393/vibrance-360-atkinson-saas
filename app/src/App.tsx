import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { TechniquesView } from './components/TechniquesView';
import { WeeklyTrackerView } from './components/WeeklyTrackerView';
import { LaughingPhilosophyView } from './components/LaughingPhilosophyView';
import { CodexView } from './components/CodexView';
import { SettingsView } from './components/SettingsView';
import { EmergencyModal } from './components/EmergencyModal';
import { BreathingModal } from './components/BreathingModal';
import {
  DailyLog,
  WeeklyMatrixData,
  DisagreeableTask,
  WorryTransmutationItem,
  FearToCourageItem,
  SecretProjectGoal,
  UserSettings
} from './types';
import {
  getTodayKey,
  loadStoredData,
  saveStoredData,
  DEFAULT_SETTINGS,
  INITIAL_WEEKLY_MATRIX,
  INITIAL_DISAGREEABLE_TASKS,
  INITIAL_WORRIES,
  INITIAL_FEARS,
  INITIAL_SECRET_PROJECTS
} from './utils/storage';
import { playSuccessChime, playTibetanBowl } from './utils/audio';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedTechniqueId, setSelectedTechniqueId] = useState<number>(1);
  const [isSOSOpen, setIsSOSOpen] = useState<boolean>(false);
  const [isBreathingOpen, setIsBreathingOpen] = useState<boolean>(false);

  // Settings
  const [settings, setSettings] = useState<UserSettings>(() =>
    loadStoredData('atkinson_settings_v1', DEFAULT_SETTINGS)
  );

  // Daily Log
  const initialDailyLog: DailyLog = {
    date: getTodayKey(),
    frequencyHz: 92,
    mood: 'sovereign',
    hourlyAliveCount: 4,
    hourlyRealSelfCount: 5,
    techniquesCompleted: [1, 3, 5],
    notes: 'Presenza costante e mente salda.',
    eveningReflection: 'Affido al subconscio la realizzazione limpida dei miei obiettivi.'
  };

  const [dailyLog, setDailyLog] = useState<DailyLog>(() =>
    loadStoredData(`atkinson_daily_log_${getTodayKey()}`, initialDailyLog)
  );

  // Weekly Matrix
  const [weeklyMatrix, setWeeklyMatrix] = useState<WeeklyMatrixData>(() =>
    loadStoredData('atkinson_weekly_matrix_v1', INITIAL_WEEKLY_MATRIX)
  );

  // Disagreeable Tasks
  const [disagreeableTasks, setDisagreeableTasks] = useState<DisagreeableTask[]>(() =>
    loadStoredData('atkinson_disagreeable_tasks_v1', INITIAL_DISAGREEABLE_TASKS)
  );

  // Worries
  const [worryItems, setWorryItems] = useState<WorryTransmutationItem[]>(() =>
    loadStoredData('atkinson_worry_items_v1', INITIAL_WORRIES)
  );

  // Fear items
  const [fearItems, setFearItems] = useState<FearToCourageItem[]>(() =>
    loadStoredData('atkinson_fear_items_v1', INITIAL_FEARS)
  );

  // Secret Projects
  const [secretProjects, setSecretProjects] = useState<SecretProjectGoal[]>(() =>
    loadStoredData('atkinson_secret_projects_v1', INITIAL_SECRET_PROJECTS)
  );

  // Save changes to localStorage
  useEffect(() => {
    saveStoredData('atkinson_settings_v1', settings);
  }, [settings]);

  useEffect(() => {
    saveStoredData(`atkinson_daily_log_${getTodayKey()}`, dailyLog);
  }, [dailyLog]);

  useEffect(() => {
    saveStoredData('atkinson_weekly_matrix_v1', weeklyMatrix);
  }, [weeklyMatrix]);

  useEffect(() => {
    saveStoredData('atkinson_disagreeable_tasks_v1', disagreeableTasks);
  }, [disagreeableTasks]);

  useEffect(() => {
    saveStoredData('atkinson_worry_items_v1', worryItems);
  }, [worryItems]);

  useEffect(() => {
    saveStoredData('atkinson_fear_items_v1', fearItems);
  }, [fearItems]);

  useEffect(() => {
    saveStoredData('atkinson_secret_projects_v1', secretProjects);
  }, [secretProjects]);

  const handleRestoreFrequency = () => {
    setDailyLog((prev) => ({
      ...prev,
      frequencyHz: 100,
      mood: 'sovereign'
    }));
  };

  const handleBreathingSessionComplete = () => {
    const nextAlive = (dailyLog.hourlyAliveCount || 0) + 1;
    const completed = dailyLog.techniquesCompleted.includes(5)
      ? dailyLog.techniquesCompleted
      : [...dailyLog.techniquesCompleted, 5];

    setDailyLog((prev) => ({
      ...prev,
      hourlyAliveCount: nextAlive,
      techniquesCompleted: completed,
      frequencyHz: Math.min(100, prev.frequencyHz + 10)
    }));
  };

  const handleResetAllData = () => {
    if (window.confirm('Sei sicuro di voler ripristinare tutti i dati predefiniti?')) {
      setDailyLog(initialDailyLog);
      setWeeklyMatrix(INITIAL_WEEKLY_MATRIX);
      setDisagreeableTasks(INITIAL_DISAGREEABLE_TASKS);
      setWorryItems(INITIAL_WORRIES);
      setFearItems(INITIAL_FEARS);
      setSecretProjects(INITIAL_SECRET_PROJECTS);
      setSettings(DEFAULT_SETTINGS);
      if (settings.audioEffectsEnabled) playSuccessChime();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-purple-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        frequencyHz={dailyLog.frequencyHz}
        streakDays={14}
        settings={settings}
        setSettings={setSettings}
        onOpenSOS={() => setIsSOSOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <Dashboard
            dailyLog={dailyLog}
            setDailyLog={setDailyLog}
            disagreeableTasks={disagreeableTasks}
            setDisagreeableTasks={setDisagreeableTasks}
            worryItems={worryItems}
            secretProjects={secretProjects}
            setActiveTab={setActiveTab}
            setSelectedTechniqueId={setSelectedTechniqueId}
            onOpenBreathing={() => setIsBreathingOpen(true)}
            onOpenSOS={() => setIsSOSOpen(true)}
            soundEnabled={settings.audioEffectsEnabled}
            speechEnabled={settings.speechVoiceEnabled}
          />
        )}

        {activeTab === 'techniques' && (
          <TechniquesView
            selectedTechniqueId={selectedTechniqueId}
            setSelectedTechniqueId={setSelectedTechniqueId}
            disagreeableTasks={disagreeableTasks}
            setDisagreeableTasks={setDisagreeableTasks}
            worryItems={worryItems}
            setWorryItems={setWorryItems}
            fearItems={fearItems}
            setFearItems={setFearItems}
            secretProjects={secretProjects}
            setSecretProjects={setSecretProjects}
            onOpenBreathing={() => setIsBreathingOpen(true)}
            onOpenSOS={() => setIsSOSOpen(true)}
            soundEnabled={settings.audioEffectsEnabled}
            speechEnabled={settings.speechVoiceEnabled}
          />
        )}

        {activeTab === 'tracker' && (
          <WeeklyTrackerView
            matrix={weeklyMatrix}
            setMatrix={setWeeklyMatrix}
            soundEnabled={settings.audioEffectsEnabled}
          />
        )}

        {activeTab === 'laughter' && (
          <LaughingPhilosophyView
            onOpenSOS={() => setIsSOSOpen(true)}
            soundEnabled={settings.audioEffectsEnabled}
            speechEnabled={settings.speechVoiceEnabled}
          />
        )}

        {activeTab === 'codex' && (
          <CodexView
            soundEnabled={settings.audioEffectsEnabled}
            speechEnabled={settings.speechVoiceEnabled}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            settings={settings}
            setSettings={setSettings}
            onResetAllData={handleResetAllData}
          />
        )}
      </main>

      {/* Modals */}
      <EmergencyModal
        isOpen={isSOSOpen}
        onClose={() => setIsSOSOpen(false)}
        onRestoreFrequency={handleRestoreFrequency}
        soundEnabled={settings.audioEffectsEnabled}
        speechEnabled={settings.speechVoiceEnabled}
      />

      <BreathingModal
        isOpen={isBreathingOpen}
        onClose={() => setIsBreathingOpen(false)}
        onSessionComplete={handleBreathingSessionComplete}
        soundEnabled={settings.audioEffectsEnabled}
        speechEnabled={settings.speechVoiceEnabled}
      />

      {/* Footer */}
      <footer className="border-t border-purple-500/20 bg-slate-950/80 backdrop-blur-md py-8 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-bold text-slate-300">
            VIBRANCE 360 • Piattaforma SaaS di Autodominio & Legge di Attrazione
          </p>
          <p className="text-slate-500">
            Ispirato all'opera classica "Thought Vibration or The Law of Attraction in the Thought World" (1906) di William Walker Atkinson.
          </p>
          <p className="text-[11px] text-amber-400/80 font-medium">
            "Segare legna e non dire nulla • Posso e Voglio • Affermo il Dominio del mio Vero Sé"
          </p>
        </div>
      </footer>

    </div>
  );
}

export default App;
