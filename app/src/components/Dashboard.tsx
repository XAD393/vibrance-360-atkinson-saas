import React, { useState } from 'react';
import {
  Crown,
  Zap,
  Shield,
  RefreshCw,
  Flame,
  Sparkles,
  Target,
  CheckCircle,
  Circle,
  Volume2,
  Plus,
  ArrowRight,
  Smile,
  Moon,
  Clock,
  Lock,
  Compass,
  CheckSquare
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TechniqueInfo, DailyLog, DisagreeableTask, WorryTransmutationItem, SecretProjectGoal } from '../types';
import { TECHNIQUES_DATA, ATKINSON_CREED } from '../data/techniques';
import { playSuccessChime, speakAffirmation, playTibetanBowl } from '../utils/audio';

interface DashboardProps {
  dailyLog: DailyLog;
  setDailyLog: React.Dispatch<React.SetStateAction<DailyLog>>;
  disagreeableTasks: DisagreeableTask[];
  setDisagreeableTasks: React.Dispatch<React.SetStateAction<DisagreeableTask[]>>;
  worryItems: WorryTransmutationItem[];
  secretProjects: SecretProjectGoal[];
  setActiveTab: (tab: string) => void;
  setSelectedTechniqueId: (id: number) => void;
  onOpenBreathing: () => void;
  onOpenSOS: () => void;
  soundEnabled: boolean;
  speechEnabled: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({
  dailyLog,
  setDailyLog,
  disagreeableTasks,
  setDisagreeableTasks,
  worryItems,
  secretProjects,
  setActiveTab,
  setSelectedTechniqueId,
  onOpenBreathing,
  onOpenSOS,
  soundEnabled,
  speechEnabled
}) => {
  const [eveningText, setEveningText] = useState<string>(dailyLog.eveningReflection || '');

  const completedCount = dailyLog.techniquesCompleted.length;
  const masteryPercentage = Math.round((completedCount / 7) * 100);

  const toggleTechniqueCompletion = (id: number) => {
    const isCompleted = dailyLog.techniquesCompleted.includes(id);
    let updated: number[];
    if (isCompleted) {
      updated = dailyLog.techniquesCompleted.filter((tId) => tId !== id);
    } else {
      updated = [...dailyLog.techniquesCompleted, id];
      if (soundEnabled) playSuccessChime();
      if (updated.length === 7) {
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      }
    }
    setDailyLog((prev) => ({
      ...prev,
      techniquesCompleted: updated,
      frequencyHz: Math.min(100, Math.max(40, 50 + updated.length * 7))
    }));
  };

  const incrementHourlyRealSelf = () => {
    const next = (dailyLog.hourlyRealSelfCount || 0) + 1;
    setDailyLog((prev) => ({ ...prev, hourlyRealSelfCount: next }));
    if (soundEnabled) playTibetanBowl(528);
    if (speechEnabled) speakAffirmation('Affermo il Dominio del mio Vero Sé', 'it');
  };

  const incrementHourlyAlive = () => {
    const next = (dailyLog.hourlyAliveCount || 0) + 1;
    setDailyLog((prev) => ({ ...prev, hourlyAliveCount: next }));
    if (soundEnabled) playTibetanBowl(432);
    if (speechEnabled) speakAffirmation('Sono Vivo!', 'it');
  };

  const handleSaveEvening = () => {
    setDailyLog((prev) => ({ ...prev, eveningReflection: eveningText }));
    if (soundEnabled) playSuccessChime();
  };

  const readCreedAloud = () => {
    if (speechEnabled) {
      speakAffirmation(ATKINSON_CREED.text, 'it');
    }
  };

  const getTechniqueIcon = (name: string) => {
    switch (name) {
      case 'Crown': return Crown;
      case 'Zap': return Zap;
      case 'Shield': return Shield;
      case 'RefreshCw': return RefreshCw;
      case 'Flame': return Flame;
      case 'Sparkles': return Sparkles;
      case 'Target': return Target;
      default: return Sparkles;
    }
  };

  const todayTask = disagreeableTasks[0];
  const activeWorry = worryItems[0];
  const activeSecret = secretProjects[0];

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Top Hero Banner: Frequency Gauge & Sovereign Status */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-purple-950/60 to-slate-950 border border-purple-500/30 p-6 sm:p-8 shadow-2xl shadow-purple-950/50">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-900/40 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-wider">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              <span>Centro di Comando del Pensiero Sovrano</span>
            </div>
            
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Regna sulla tua Mente, <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-amber-300 via-purple-300 to-indigo-200 bg-clip-text text-transparent">
                Plasma la tua Realtà
              </span>
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              "L'uomo che comprende l'uso della Forza del Pensiero può fare di se stesso praticamente ciò che vuole."
              <span className="text-amber-400 font-semibold ml-1">— W. W. Atkinson</span>
            </p>
          </div>

          {/* Gauge Widget */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-4 bg-slate-950/60 border border-purple-500/30 p-4 sm:p-5 rounded-2xl backdrop-blur-md">
            <div className="relative flex items-center justify-center w-24 h-24">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-amber-400 transition-all duration-1000 ease-out"
                  strokeDasharray={`${dailyLog.frequencyHz}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-xl font-black text-white">{dailyLog.frequencyHz}</span>
                <span className="text-[9px] uppercase font-bold tracking-widest text-amber-300">Hz</span>
              </div>
            </div>

            <div className="space-y-1 text-center sm:text-left">
              <div className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">
                Frequenza Giornaliera
              </div>
              <div className="text-sm font-extrabold text-white">
                {dailyLog.frequencyHz >= 85 ? '👑 Sovrano Inviolabile' : dailyLog.frequencyHz >= 70 ? '⚡ Volontà Positiva' : '🔄 In Allineamento'}
              </div>
              <div className="text-xs text-purple-300 font-medium">
                {completedCount}/7 Tecniche Completate ({masteryPercentage}%)
              </div>
            </div>
          </div>

        </div>

        {/* Working Creed Audio Bar */}
        <div className="mt-6 pt-6 border-t border-purple-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="text-xs text-slate-300">
              <strong>Formula Operativa:</strong> "Posso e Voglio" (I Can and I Will) • freccia scagliata al successo.
            </div>
          </div>
          <button
            onClick={readCreedAloud}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-purple-900/50 hover:bg-purple-800/60 text-purple-200 border border-purple-500/30 text-xs font-semibold transition-colors"
          >
            <Volume2 className="w-3.5 h-3.5 text-amber-300" />
            <span>Ascolta Credo Atkinson</span>
          </button>
        </div>

      </div>

      {/* Hourly Affirmations Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Real Self Hourly Trigger */}
        <div className="bg-slate-900/70 border border-purple-500/30 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Crown className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-purple-300">Tecnica 1: Real Self</span>
            </div>
            <p className="text-sm font-extrabold text-white">"Affermo il Dominio del mio Vero Sé"</p>
            <p className="text-xs text-slate-400">Target orario: 8-12 volte al giorno • Oggi: <strong className="text-amber-400">{dailyLog.hourlyRealSelfCount || 0}</strong></p>
          </div>
          <button
            onClick={incrementHourlyRealSelf}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-md shadow-purple-600/30 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Afferma (+1)</span>
          </button>
        </div>

        {/* Life-Force Hourly Trigger */}
        <div className="bg-slate-900/70 border border-emerald-500/30 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Flame className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">Tecnica 5: Forza Vitale</span>
            </div>
            <p className="text-sm font-extrabold text-white">"SONO VIVO!" (I Am Alive)</p>
            <p className="text-xs text-slate-400">Target orario: 8-12 volte al giorno • Oggi: <strong className="text-emerald-400">{dailyLog.hourlyAliveCount || 0}</strong></p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={onOpenBreathing}
              className="px-3 py-2.5 rounded-xl bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 text-xs font-semibold transition-colors"
              title="Avvia Respiro Guidato"
            >
              Respiro
            </button>
            <button
              onClick={incrementHourlyAlive}
              className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-600/30 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Afferma (+1)</span>
            </button>
          </div>
        </div>

      </div>

      {/* Main 7 Techniques Daily Checklist */}
      <div className="bg-slate-900/80 border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white flex items-center space-x-2">
              <CheckSquare className="w-6 h-6 text-amber-400" />
              <span>Protocollo Quotidiano delle 7 Tecniche</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Segna con una spunta ogni tecnica applicata oggi per mantenere attiva la Legge di Attrazione.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('techniques')}
            className="flex items-center space-x-1.5 text-xs font-bold text-purple-300 hover:text-amber-300 transition-colors"
          >
            <span>Vedi dettagli e guide complete</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TECHNIQUES_DATA.map((tech) => {
            const isCompleted = dailyLog.techniquesCompleted.includes(tech.id);
            const Icon = getTechniqueIcon(tech.iconName);

            return (
              <div
                key={tech.id}
                className={`relative group rounded-2xl p-5 border transition-all duration-300 ${
                  isCompleted
                    ? 'bg-purple-950/30 border-purple-500/50 shadow-lg shadow-purple-900/20'
                    : 'bg-slate-950/60 border-slate-800 hover:border-purple-500/30'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center space-x-3">
                    <div
                      className="p-2.5 rounded-xl border flex items-center justify-center"
                      style={{
                        backgroundColor: tech.accentBg,
                        borderColor: `${tech.color}50`,
                        color: tech.color
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                        Tecnica {tech.id}
                      </div>
                      <h3 className="text-sm font-extrabold text-white group-hover:text-purple-300 transition-colors">
                        {tech.name}
                      </h3>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleTechniqueCompletion(tech.id)}
                    className="p-1 rounded-lg hover:scale-110 transition-transform"
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6 text-emerald-400 fill-emerald-500/20" />
                    ) : (
                      <Circle className="w-6 h-6 text-slate-600 hover:text-purple-400" />
                    )}
                  </button>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 mb-3">
                  {tech.practicalExercise}
                </p>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-amber-400 italic truncate max-w-[170px]">
                    "{tech.keyAffirmation}"
                  </span>
                  <button
                    onClick={() => {
                      setSelectedTechniqueId(tech.id);
                      setActiveTab('techniques');
                    }}
                    className="text-[11px] font-bold text-purple-400 hover:text-white flex items-center space-x-1"
                  >
                    <span>Esercizio</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Focus & Practice Widgets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Widget 1: Compito Sgradevole del Giorno (Tecnica 2) */}
        <div className="bg-slate-900/80 border border-amber-500/30 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-amber-400 mb-3">
              <Zap className="w-5 h-5" />
              <h3 className="text-base font-black text-white">Compito Sgradevole (30 Giorni)</h3>
            </div>
            <p className="text-xs text-slate-300 mb-4">
              Tecnica 2: Addestra lo strumento mentale affrontando subito ciò che rimanderesti.
            </p>

            {todayTask ? (
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="flex items-start justify-between">
                  <p className="text-xs font-semibold text-slate-200">{todayTask.task}</p>
                  <input
                    type="checkbox"
                    checked={todayTask.completed}
                    onChange={() => {
                      const updated = disagreeableTasks.map((t) =>
                        t.id === todayTask.id ? { ...t, completed: !t.completed, performedWithJoy: true } : t
                      );
                      setDisagreeableTasks(updated);
                      if (!todayTask.completed && soundEnabled) playSuccessChime();
                    }}
                    className="w-5 h-5 rounded text-amber-500 accent-amber-500 mt-0.5 cursor-pointer"
                  />
                </div>
                <div className="text-[11px] text-amber-400/90 font-medium">
                  {todayTask.completed ? '✓ Eseguito con prontezza ed allegria!' : '⏳ In attesa di esecuzione deliberata'}
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">Nessun compito sgradevole assegnato per oggi.</p>
            )}
          </div>

          <button
            onClick={() => {
              setSelectedTechniqueId(2);
              setActiveTab('techniques');
            }}
            className="mt-4 w-full py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors"
          >
            <span>Gestisci Sfida 30 Giorni</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Widget 2: Trasmutazione Preoccupazione (Tecnica 4) */}
        <div className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 mb-3">
              <RefreshCw className="w-5 h-5" />
              <h3 className="text-base font-black text-white">Trasmutatore di Preoccupazioni</h3>
            </div>
            <p className="text-xs text-slate-300 mb-4">
              Tecnica 4: Poiché la mente cosciente tiene un solo pensiero alla volta, focalizzati sull'opposto positivo.
            </p>

            {activeWorry ? (
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="text-[10px] uppercase font-bold text-rose-400 tracking-wider">Preoccupazione iniziale:</div>
                <p className="text-xs text-slate-300 line-clamp-1 italic">"{activeWorry.worry}"</p>
                <div className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider mt-2">Opposto luminoso su cui focalizzarsi:</div>
                <p className="text-xs font-bold text-white line-clamp-2">"{activeWorry.oppositePositiveFocus}"</p>
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">Nessuna preoccupazione in corso di trasmutazione.</p>
            )}
          </div>

          <button
            onClick={() => {
              setSelectedTechniqueId(4);
              setActiveTab('techniques');
            }}
            className="mt-4 w-full py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors"
          >
            <span>Apri Alchimia di Pensiero</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Widget 3: Segare Legna e Non Dire Nulla (Tecnica 7) */}
        <div className="bg-slate-900/80 border border-blue-500/30 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-blue-400 mb-3">
              <Lock className="w-5 h-5" />
              <h3 className="text-base font-black text-white">Silenzio Operativo ("Segare Legna")</h3>
            </div>
            <p className="text-xs text-slate-300 mb-4">
              Tecnica 7: Nessuna perdita di vapore narrando i tuoi progetti alla folla di curiosi.
            </p>

            {activeSecret ? (
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-white">{activeSecret.title}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-900/50 text-blue-300 font-bold">
                    🔒 SEGRETO
                  </span>
                </div>
                <p className="text-xs text-slate-400 line-clamp-1">{activeSecret.rulingPassion}</p>
                <div className="text-[11px] text-blue-300 font-bold">
                  ⚡ {activeSecret.hoursWorkedInSilence}h Lavorate nel Sacro Silenzio
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">Nessun progetto segreto registrato.</p>
            )}
          </div>

          <button
            onClick={() => {
              setSelectedTechniqueId(7);
              setActiveTab('techniques');
            }}
            className="mt-4 w-full py-2.5 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/30 text-blue-300 font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors"
          >
            <span>Apri Caveau dei Progetti</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Subconscious Night Incubator Card */}
      <div className="rounded-3xl bg-gradient-to-r from-indigo-950/60 via-purple-950/40 to-slate-950 border border-indigo-500/30 p-6 sm:p-8 shadow-xl">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            <Moon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-white">Incubatore Notturno del Subconscio</h3>
            <p className="text-xs text-slate-300">
              "Affida il tuo obiettivo dominante al subconscio prima di addormentarti in totale rilassamento; esso lavorerà per te tutta la notte." — W. W. Atkinson
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <textarea
            value={eveningText}
            onChange={(e) => setEveningText(e.target.value)}
            placeholder="Scrivi qui la tua intenzione serale, la Passione Dominante o la formula del Vero Sé prima di coricarti..."
            className="w-full h-24 px-4 py-3 rounded-2xl bg-slate-950/80 border border-indigo-500/30 focus:border-indigo-400 focus:outline-none text-white text-xs sm:text-sm placeholder-slate-600 resize-none"
          />
          <div className="flex justify-end">
            <button
              onClick={handleSaveEvening}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all active:scale-95"
            >
              Salva Intenzione Notturna
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
