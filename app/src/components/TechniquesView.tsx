import React, { useState } from 'react';
import {
  Crown,
  Zap,
  Shield,
  RefreshCw,
  Flame,
  Sparkles,
  Target,
  Volume2,
  CheckCircle2,
  Plus,
  Trash2,
  Play,
  ArrowRight,
  ShieldAlert,
  Smile,
  Lock,
  Eye,
  Check,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  TechniqueInfo,
  DisagreeableTask,
  WorryTransmutationItem,
  FearToCourageItem,
  SecretProjectGoal
} from '../types';
import { TECHNIQUES_DATA, SAMPLE_DISAGREEABLE_TASKS } from '../data/techniques';
import {
  playSuccessChime,
  playTibetanBowl,
  speakAffirmation,
  playFuoriSound
} from '../utils/audio';

interface TechniquesViewProps {
  selectedTechniqueId: number;
  setSelectedTechniqueId: (id: number) => void;
  disagreeableTasks: DisagreeableTask[];
  setDisagreeableTasks: React.Dispatch<React.SetStateAction<DisagreeableTask[]>>;
  worryItems: WorryTransmutationItem[];
  setWorryItems: React.Dispatch<React.SetStateAction<WorryTransmutationItem[]>>;
  fearItems: FearToCourageItem[];
  setFearItems: React.Dispatch<React.SetStateAction<FearToCourageItem[]>>;
  secretProjects: SecretProjectGoal[];
  setSecretProjects: React.Dispatch<React.SetStateAction<SecretProjectGoal[]>>;
  onOpenBreathing: () => void;
  onOpenSOS: () => void;
  soundEnabled: boolean;
  speechEnabled: boolean;
}

export const TechniquesView: React.FC<TechniquesViewProps> = ({
  selectedTechniqueId,
  setSelectedTechniqueId,
  disagreeableTasks,
  setDisagreeableTasks,
  worryItems,
  setWorryItems,
  fearItems,
  setFearItems,
  secretProjects,
  setSecretProjects,
  onOpenBreathing,
  onOpenSOS,
  soundEnabled,
  speechEnabled
}) => {
  const currentTech = TECHNIQUES_DATA.find((t) => t.id === selectedTechniqueId) || TECHNIQUES_DATA[0];

  // Forms state
  const [newTaskText, setNewTaskText] = useState('');
  
  // Worry form
  const [newWorry, setNewWorry] = useState('');
  const [newWorryDesire, setNewWorryDesire] = useState('');
  const [newWorryFocus, setNewWorryFocus] = useState('');
  const [newWorryAction, setNewWorryAction] = useState('');

  // Fear form
  const [newFear, setNewFear] = useState('');
  const [newFearAction, setNewFearAction] = useState('');

  // Secret project form
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjPassion, setNewProjPassion] = useState('');
  const [newProjIntent, setNewProjIntent] = useState('');

  // Acting-Out State
  const [actingOutReps, setActingOutReps] = useState(0);

  // Handlers for Tecnica 2 (Volontà)
  const handleAddDisagreeableTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    const newTask: DisagreeableTask = {
      id: `dt-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      task: newTaskText,
      completed: false,
      performedWithJoy: false,
      notes: ''
    };
    setDisagreeableTasks([newTask, ...disagreeableTasks]);
    setNewTaskText('');
    if (soundEnabled) playSuccessChime();
  };

  const handleAddRandomPreset = () => {
    const random = SAMPLE_DISAGREEABLE_TASKS[Math.floor(Math.random() * SAMPLE_DISAGREEABLE_TASKS.length)];
    const newTask: DisagreeableTask = {
      id: `dt-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      task: random,
      completed: false,
      performedWithJoy: false,
      notes: 'Presa dal repertorio pratico di Atkinson.'
    };
    setDisagreeableTasks([newTask, ...disagreeableTasks]);
    if (soundEnabled) playSuccessChime();
  };

  // Handlers for Tecnica 3 (Coraggio)
  const handleAddFearToCourage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFear.trim()) return;
    const item: FearToCourageItem = {
      id: `fc-${Date.now()}`,
      fear: newFear,
      courageAffirmation: `Sono pieno di Coraggio e forza inesauribile. Posso e Voglio superare "${newFear}".`,
      actionToTake: newFearAction || 'Compiere immediatamente l\'azione temuta con passo sicuro.',
      actionTaken: false,
      date: new Date().toISOString().split('T')[0]
    };
    setFearItems([item, ...fearItems]);
    setNewFear('');
    setNewFearAction('');
    if (soundEnabled) playTibetanBowl(528);
    if (speechEnabled) speakAffirmation(item.courageAffirmation, 'it');
  };

  // Handlers for Tecnica 4 (Trasmutazione)
  const handleAddWorry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorry.trim()) return;
    const item: WorryTransmutationItem = {
      id: `w-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      worry: newWorry,
      intenseDesire: newWorryDesire || `Non sopporterò più questo: esigo la totale risoluzione e abbondanza!`,
      oppositePositiveFocus: newWorryFocus || `Focalizzo interamente l'attenzione sul trionfo e la sicurezza.`,
      actionPlan: newWorryAction ? [newWorryAction] : ['Eseguire la prima mossa risolutiva oggi stesso.'],
      status: 'transmuting'
    };
    setWorryItems([item, ...worryItems]);
    setNewWorry('');
    setNewWorryDesire('');
    setNewWorryFocus('');
    setNewWorryAction('');
    if (soundEnabled) playSuccessChime();
  };

  // Handlers for Tecnica 7 (Silenzio Operativo)
  const handleAddSecretProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim()) return;
    const newProj: SecretProjectGoal = {
      id: `sp-${Date.now()}`,
      title: newProjTitle,
      description: 'Custodito nel riserbo operativo ("Segare legna e non dire nulla").',
      rulingPassion: newProjPassion || 'Realizzare l\'opera con eccellenza suprema.',
      subconsciousIntent: newProjIntent || 'La mia mente profonda attrae tutte le risorse e soluzioni.',
      hoursWorkedInSilence: 0,
      isKeptSecret: true,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setSecretProjects([newProj, ...secretProjects]);
    setNewProjTitle('');
    setNewProjPassion('');
    setNewProjIntent('');
    if (soundEnabled) playTibetanBowl(432);
  };

  const incrementSilenceHours = (id: string) => {
    const updated = secretProjects.map((p) =>
      p.id === id ? { ...p, hoursWorkedInSilence: Math.round((p.hoursWorkedInSilence + 0.5) * 10) / 10 } : p
    );
    setSecretProjects(updated);
    if (soundEnabled) playSuccessChime();
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* 7 Technique Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {TECHNIQUES_DATA.map((t) => {
          const isSelected = t.id === selectedTechniqueId;
          return (
            <button
              key={t.id}
              onClick={() => {
                setSelectedTechniqueId(t.id);
                if (soundEnabled) playTibetanBowl(400 + t.id * 30);
              }}
              className={`p-3 rounded-2xl border text-left transition-all duration-200 ${
                isSelected
                  ? 'bg-purple-950/80 border-purple-400 shadow-lg shadow-purple-900/30 scale-[1.03]'
                  : 'bg-slate-900/60 border-slate-800 hover:border-purple-500/30 text-slate-400'
              }`}
            >
              <div className="text-[10px] font-black uppercase tracking-widest text-amber-400">
                Tecnica {t.id}
              </div>
              <div className={`text-xs font-bold truncate mt-0.5 ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                {t.name.split(' ')[0]} {t.name.split(' ')[1] || ''}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Selected Technique Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-purple-500/30 p-6 sm:p-8 shadow-2xl shadow-purple-950/40">
        
        {/* Header with Affirmation & Audio */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-purple-500/20">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-xs uppercase font-extrabold px-3 py-1 rounded-full bg-purple-900/50 text-purple-300 border border-purple-500/30">
                {currentTech.category}
              </span>
              <span className="text-xs text-slate-400">Tecnica {currentTech.id} di 7</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {currentTech.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              {currentTech.subtitle}
            </p>
          </div>

          {/* Key Affirmation Speaker */}
          <div className="flex items-center space-x-3 bg-purple-950/40 border border-purple-500/30 p-3 rounded-2xl">
            <div className="text-right">
              <div className="text-[10px] uppercase font-bold text-purple-400">Affermazione Chiave</div>
              <div className="text-sm font-black text-amber-300">"{currentTech.keyAffirmation}"</div>
            </div>
            <button
              onClick={() => {
                if (speechEnabled) speakAffirmation(currentTech.keyAffirmation, 'it');
                if (soundEnabled) playTibetanBowl(528);
              }}
              className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-600/30 transition-all active:scale-95"
              title="Ascolta l'affermazione regale"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Practical Instructions & Atkinson Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-6">
          <div className="space-y-3 bg-slate-950/50 p-5 rounded-2xl border border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400">
              Istruzioni Operative Passo-Passo
            </h3>
            <ul className="space-y-2">
              {currentTech.instructions.map((inst, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-200">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{inst}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between space-y-4 bg-gradient-to-br from-purple-950/30 to-slate-950/60 p-5 rounded-2xl border border-purple-500/20">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                Obiettivo Finale & Risonanza
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                {currentTech.finalObjective}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs italic text-purple-300">
              {currentTech.quote}
              <div className="text-[10px] font-bold text-slate-400 not-italic mt-1 text-right">— W. W. Atkinson</div>
            </div>
          </div>
        </div>

        {/* INTERACTIVE WORKBENCH SPECIFIC TO EACH TECHNIQUE */}
        <div className="pt-6 border-t border-purple-500/20">
          
          {/* TECHNIQUE 1: REAL SELF (VERO SÉ) */}
          {currentTech.id === 1 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-amber-400">
                <Crown className="w-5 h-5" />
                <h3 className="text-lg font-black text-white">Laboratorio del Vero Sé: Il Re sul Trono</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-gradient-to-b from-purple-900/20 to-slate-950 border border-purple-500/30 space-y-4">
                  <h4 className="text-sm font-bold text-purple-300">Visualizzazione Regale</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Chiudi gli occhi per 30 secondi. Visualizza te stesso come un Sovrano imperturbabile sul suo trono dorato nel castello della tua mente. Tutti i pensieri inferiori, le futili provocazioni e le paure si inchinano al tuo cenno.
                  </p>
                  <button
                    onClick={() => {
                      if (soundEnabled) playTibetanBowl(432);
                      if (speechEnabled) speakAffirmation("Io sono il Sovrano della mia mente. Tutti gli impulsi inferiori obbediscono al mio comando.", "it");
                    }}
                    className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition-all"
                  >
                    👑 Guida Visualizzazione & Audio Gong
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-b from-red-950/20 to-slate-950 border border-red-500/30 space-y-4">
                  <h4 className="text-sm font-bold text-red-300">Defusore di Rabbia & Gelosia</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Quando sorge l'ira: <strong>abbassa istantaneamente il volume della voce</strong>. Quando sorge gelosia: ridi della natura infantile dell'impulso. L'ira è indegna del Sé sviluppato.
                  </p>
                  <button
                    onClick={() => {
                      if (soundEnabled) playTibetanBowl(528);
                      if (speechEnabled) speakAffirmation("Abbasso la voce. Mantengo il perfetto autocontrollo regale.", "it");
                    }}
                    className="w-full py-3 rounded-xl bg-red-950 hover:bg-red-900 border border-red-500/40 text-red-200 font-bold text-xs transition-all"
                  >
                    🛡️ Attiva Tono di Voce Sovrano & Calma
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TECHNIQUE 2: VOLONTÀ (WILL POWER & 30-DAY DISAGREEABLE TASK) */}
          {currentTech.id === 2 && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-2 text-amber-400">
                  <Zap className="w-5 h-5" />
                  <h3 className="text-lg font-black text-white">Sfida 30 Giorni: Il Compito Sgradevole</h3>
                </div>
                <button
                  onClick={handleAddRandomPreset}
                  className="text-xs font-bold text-amber-300 hover:text-white px-3 py-1.5 rounded-xl bg-amber-950/60 border border-amber-500/30 transition-colors"
                >
                  + Compito Casuale Atkinson
                </button>
              </div>

              {/* Add Custom Task Form */}
              <form onSubmit={handleAddDisagreeableTask} className="flex gap-2">
                <input
                  type="text"
                  value={newTaskText}
                  onChange={(e) => setNewTaskText(e.target.value)}
                  placeholder="Quale compito sgradevole o rimandato eseguirai oggi con allegria?"
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-amber-500/30 focus:border-amber-400 focus:outline-none text-white text-xs sm:text-sm placeholder-slate-600"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-black text-xs shadow-lg shadow-amber-600/30 transition-all"
                >
                  Aggiungi
                </button>
              </form>

              {/* Tasks List */}
              <div className="space-y-3">
                {disagreeableTasks.map((t) => (
                  <div
                    key={t.id}
                    className={`p-4 rounded-2xl border flex items-center justify-between gap-4 transition-all ${
                      t.completed
                        ? 'bg-amber-950/20 border-amber-500/40 text-slate-300'
                        : 'bg-slate-950/60 border-slate-800 text-white'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={t.completed}
                        onChange={() => {
                          const updated = disagreeableTasks.map((item) =>
                            item.id === t.id ? { ...item, completed: !item.completed, performedWithJoy: true } : item
                          );
                          setDisagreeableTasks(updated);
                          if (!t.completed && soundEnabled) playSuccessChime();
                        }}
                        className="w-5 h-5 rounded text-amber-500 accent-amber-500 cursor-pointer"
                      />
                      <div>
                        <div className={`text-xs sm:text-sm font-semibold ${t.completed ? 'line-through text-slate-400' : ''}`}>
                          {t.task}
                        </div>
                        {t.completed && (
                          <div className="text-[10px] text-amber-400 font-bold mt-0.5">
                            ✓ Compiuto con prontezza ed allegria! (Mente addestrata)
                          </div>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => setDisagreeableTasks(disagreeableTasks.filter((item) => item.id !== t.id))}
                      className="text-slate-600 hover:text-rose-400 p-1 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TECHNIQUE 3: IMMUNITÀ E CORAGGIO ("POSSO E VOGLIO") */}
          {currentTech.id === 3 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-red-400">
                <Shield className="w-5 h-5" />
                <h3 className="text-lg font-black text-white">Generatore di Coraggio & Formula "Posso e Voglio"</h3>
              </div>

              {/* Add Fear Form */}
              <form onSubmit={handleAddFearToCourage} className="p-5 rounded-2xl bg-slate-950/60 border border-red-500/30 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-red-400">
                  Trasforma una Paura in Luce di Coraggio
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newFear}
                    onChange={(e) => setNewFear(e.target.value)}
                    placeholder="Quale dubbio o timore stai avvertendo?"
                    className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-red-400 focus:outline-none text-white text-xs placeholder-slate-600"
                  />
                  <input
                    type="text"
                    value={newFearAction}
                    onChange={(e) => setNewFearAction(e.target.value)}
                    placeholder="Azione audace che compirai subito (Posso e Voglio)"
                    className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-red-400 focus:outline-none text-white text-xs placeholder-slate-600"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-xs shadow-lg shadow-red-600/30 transition-all"
                >
                  ⚡ Converti in Formula "Posso e Voglio"
                </button>
              </form>

              {/* Fear to Courage List */}
              <div className="space-y-3">
                {fearItems.map((item) => (
                  <div key={item.id} className="p-5 rounded-2xl bg-gradient-to-r from-red-950/30 to-purple-950/30 border border-red-500/30 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold text-red-400">Paura Debellata: "{item.fear}"</span>
                      <button
                        onClick={() => setFearItems(fearItems.filter((f) => f.id !== item.id))}
                        className="text-slate-600 hover:text-rose-400 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-sm font-black text-amber-300">"{item.courageAffirmation}"</div>
                    <div className="pt-2 flex items-center justify-between text-xs text-slate-300 border-t border-slate-800">
                      <span><strong>Azione:</strong> {item.actionToTake}</span>
                      <button
                        onClick={() => {
                          const updated = fearItems.map((f) => f.id === item.id ? { ...f, actionTaken: !f.actionTaken } : f);
                          setFearItems(updated);
                          if (soundEnabled) playSuccessChime();
                        }}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                          item.actionTaken ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {item.actionTaken ? '✓ Azione Compiuta!' : 'Segna come Compiuta'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TECHNIQUE 4: TRASMUTAZIONE DELLA PREOCCUPAZIONE */}
          {currentTech.id === 4 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-cyan-400">
                <RefreshCw className="w-5 h-5" />
                <h3 className="text-lg font-black text-white">Alchimia Mentale: Trasmutatore di Preoccupazioni</h3>
              </div>

              {/* Add Worry Form */}
              <form onSubmit={handleAddWorry} className="p-5 rounded-2xl bg-slate-950/60 border border-cyan-500/30 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                  La mente contiene un solo pensiero alla volta: sostituisci l'ansia con il trionfo
                </h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={newWorry}
                    onChange={(e) => setNewWorry(e.target.value)}
                    placeholder="1. Quale preoccupazione ti sta togliendo energia?"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs placeholder-slate-600"
                  />
                  <input
                    type="text"
                    value={newWorryDesire}
                    onChange={(e) => setNewWorryDesire(e.target.value)}
                    placeholder="2. Grido di Reazione: 'Non sopporterò più questo, esigo...'"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs placeholder-slate-600"
                  />
                  <input
                    type="text"
                    value={newWorryFocus}
                    onChange={(e) => setNewWorryFocus(e.target.value)}
                    placeholder="3. Concetto luminoso e positivo su cui focalizzarti al 100%"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs placeholder-slate-600"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-black text-xs shadow-lg shadow-cyan-600/30 transition-all"
                >
                  🔄 Trasforma in Desiderio Attivo & Piano
                </button>
              </form>

              {/* Worry items */}
              <div className="space-y-3">
                {worryItems.map((item) => (
                  <div key={item.id} className="p-5 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold text-rose-400">Preoccupazione iniziale: {item.worry}</span>
                      <button
                        onClick={() => setWorryItems(worryItems.filter((w) => w.id !== item.id))}
                        className="text-slate-600 hover:text-rose-400 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                      <div className="text-[10px] uppercase font-bold text-amber-400">Canalizzazione Energetica:</div>
                      <div className="text-xs text-slate-200 mt-0.5 font-medium">"{item.intenseDesire}"</div>
                    </div>
                    <div className="p-3 rounded-xl bg-cyan-950/50 border border-cyan-500/40">
                      <div className="text-[10px] uppercase font-bold text-cyan-300">Focus Luminoso Unico:</div>
                      <div className="text-sm font-black text-white mt-0.5">"{item.oppositePositiveFocus}"</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TECHNIQUE 5: FORZA VITALE */}
          {currentTech.id === 5 && (
            <div className="space-y-6 text-center">
              <div className="flex items-center justify-center space-x-2 text-emerald-400">
                <Flame className="w-5 h-5" />
                <h3 className="text-lg font-black text-white">Attivazione Forza Vitale (Life-Force)</h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
                "Non essere un cadavere vivente. Fai scorrere l'energia dell'Assoluto dentro di te attraverso il respiro ritmico e l'affermazione 'SONO VIVO!'."
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={onOpenBreathing}
                  className="px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-sm shadow-xl shadow-emerald-600/30 transition-all hover:scale-105 active:scale-95 flex items-center space-x-2"
                >
                  <Flame className="w-5 h-5 text-yellow-300" />
                  <span>AVVIA RESPIRO GUIDATO ATKINSON (5 CICLI)</span>
                </button>
              </div>
            </div>
          )}

          {/* TECHNIQUE 6: RIPROGRAMMARE ABITUDO-MENTE */}
          {currentTech.id === 6 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-pink-400">
                <Sparkles className="w-5 h-5" />
                <h3 className="text-lg font-black text-white">Comando Repentino & Legge di James</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Shock Button */}
                <div className="p-6 rounded-2xl bg-pink-950/20 border border-pink-500/30 flex flex-col justify-between items-center text-center space-y-4">
                  <div>
                    <h4 className="text-sm font-bold text-pink-300 mb-1">Il Comando Repentino</h4>
                    <p className="text-xs text-slate-300">
                      Spezza sul nascere la piega mentale negativa (gelosia, rabbia, lamento) prima che si consolidi.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      if (soundEnabled) playFuoriSound();
                      if (speechEnabled) speakAffirmation("FUORI! SCIÒ!", "it");
                      confetti({ particleCount: 50, spread: 60 });
                    }}
                    className="w-36 h-36 rounded-full bg-gradient-to-tr from-pink-600 via-rose-600 to-red-600 text-white font-black text-xl shadow-2xl shadow-pink-600/40 hover:scale-105 active:scale-90 transition-all flex flex-col items-center justify-center border-4 border-pink-400/40"
                  >
                    <ShieldAlert className="w-8 h-8 mb-1" />
                    <span>FUORI! SCIÒ!</span>
                  </button>

                  <span className="text-[11px] text-slate-400 font-medium">Clicca per spezzare l'automatismo</span>
                </div>

                {/* Acting Out Reprogrammer */}
                <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-4">
                  <h4 className="text-sm font-bold text-white">Recitare il Ruolo (Acting-Out)</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Per acquisire una nuova abitudine, ripeti a te stesso con entusiasmo: <strong>"Mi piace fare questa cosa!"</strong> e compi i gesti necessari finché non diventa naturale.
                  </p>

                  <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 text-center space-y-2">
                    <div className="text-xs uppercase font-bold text-purple-300">Ripetizioni d'Entusiasmo Eseguite:</div>
                    <div className="text-3xl font-black text-amber-300">{actingOutReps}</div>
                  </div>

                  <button
                    onClick={() => {
                      setActingOutReps((prev) => prev + 1);
                      if (soundEnabled) playSuccessChime();
                      if (speechEnabled) speakAffirmation("Mi piace fare questa cosa con entusiasmo e gioia!", "it");
                    }}
                    className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md shadow-purple-600/30 transition-all"
                  >
                    +1 "Mi Piace Fare Questo!" (Acting-Out)
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* TECHNIQUE 7: CONCENTRAZIONE & SILENZIO OPERATIVO */}
          {currentTech.id === 7 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-blue-400">
                <Target className="w-5 h-5" />
                <h3 className="text-lg font-black text-white">Caveau di Silenzio Operativo ("Segare Legna")</h3>
              </div>

              {/* Add Secret Project */}
              <form onSubmit={handleAddSecretProject} className="p-5 rounded-2xl bg-slate-950/60 border border-blue-500/30 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400">
                  Custodisci la tua Passione Dominante (Ruling Passion) lontano dalla folla
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={newProjTitle}
                    onChange={(e) => setNewProjTitle(e.target.value)}
                    placeholder="Nome del Progetto Riservato"
                    className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-blue-400 focus:outline-none text-white text-xs placeholder-slate-600"
                  />
                  <input
                    type="text"
                    value={newProjPassion}
                    onChange={(e) => setNewProjPassion(e.target.value)}
                    placeholder="Passione Dominante (Ruling Passion)"
                    className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-blue-400 focus:outline-none text-white text-xs placeholder-slate-600"
                  />
                  <input
                    type="text"
                    value={newProjIntent}
                    onChange={(e) => setNewProjIntent(e.target.value)}
                    placeholder="Comando Notturno al Subconscio"
                    className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-blue-400 focus:outline-none text-white text-xs placeholder-slate-600"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs shadow-lg shadow-blue-600/30 transition-all"
                >
                  🔒 Sigilla Progetto nel Caveau Riservato
                </button>
              </form>

              {/* Secret projects list */}
              <div className="space-y-4">
                {secretProjects.map((p) => (
                  <div key={p.id} className="p-5 rounded-2xl bg-blue-950/20 border border-blue-500/30 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Lock className="w-4 h-4 text-amber-400" />
                        <h4 className="text-sm font-black text-white">{p.title}</h4>
                      </div>
                      <button
                        onClick={() => setSecretProjects(secretProjects.filter((item) => item.id !== p.id))}
                        className="text-slate-600 hover:text-rose-400 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                        <span className="text-[10px] font-bold uppercase text-blue-300">Ruling Passion:</span>
                        <p className="text-slate-200 mt-0.5">{p.rulingPassion}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                        <span className="text-[10px] font-bold uppercase text-purple-300">Subconscio Notturno:</span>
                        <p className="text-slate-200 mt-0.5">{p.subconsciousIntent}</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                      <span className="text-xs text-slate-300">
                        ⚡ <strong>{p.hoursWorkedInSilence} ore</strong> lavorate nel sacro silenzio
                      </span>
                      <button
                        onClick={() => incrementSilenceHours(p.id)}
                        className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
                      >
                        +0.5h Silenzio Profondo
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
