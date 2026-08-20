import React, { useState, useEffect } from 'react';
import { X, Flame, Sparkles, Play, Square, Volume2, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playBreathTone, playSuccessChime, speakAffirmation } from '../utils/audio';

interface BreathingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSessionComplete: () => void;
  soundEnabled: boolean;
  speechEnabled: boolean;
}

type BreathPhase = 'idle' | 'inhale' | 'hold-in' | 'exhale' | 'hold-out';

export const BreathingModal: React.FC<BreathingModalProps> = ({
  isOpen,
  onClose,
  onSessionComplete,
  soundEnabled,
  speechEnabled
}) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [phase, setPhase] = useState<BreathPhase>('idle');
  const [timer, setTimer] = useState<number>(4);
  const [cyclesCompleted, setCyclesCompleted] = useState<number>(0);
  const targetCycles = 5;

  useEffect(() => {
    if (!isOpen) {
      setIsActive(false);
      setPhase('idle');
      setCyclesCompleted(0);
      setTimer(4);
    }
  }, [isOpen]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (isActive) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            // Transition phase
            if (phase === 'inhale') {
              if (soundEnabled) playBreathTone('hold');
              setPhase('hold-in');
              return 2;
            } else if (phase === 'hold-in') {
              if (soundEnabled) playBreathTone('exhale');
              setPhase('exhale');
              return 4;
            } else if (phase === 'exhale') {
              if (soundEnabled) playBreathTone('hold');
              setPhase('hold-out');
              return 2;
            } else if (phase === 'hold-out' || phase === 'idle') {
              const nextCycle = cyclesCompleted + 1;
              setCyclesCompleted(nextCycle);
              if (nextCycle >= targetCycles) {
                // Completed all cycles
                setIsActive(false);
                setPhase('idle');
                if (soundEnabled) playSuccessChime();
                if (speechEnabled) speakAffirmation("SONO VIVO! Forza, Vita ed Energia radiante fluiscono in me!", "it");
                confetti({ particleCount: 80, spread: 60 });
                onSessionComplete();
                return 0;
              } else {
                if (soundEnabled) playBreathTone('inhale');
                setPhase('inhale');
                return 4;
              }
            }
            return 4;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, phase, cyclesCompleted, targetCycles, soundEnabled, speechEnabled, onSessionComplete]);

  if (!isOpen) return null;

  const startBreathing = () => {
    setIsActive(true);
    setPhase('inhale');
    setTimer(4);
    setCyclesCompleted(0);
    if (soundEnabled) playBreathTone('inhale');
    if (speechEnabled) speakAffirmation("Inizia l'inspirazione: assorbi Forza, Vita ed Energia.", "it");
  };

  const stopBreathing = () => {
    setIsActive(false);
    setPhase('idle');
    setTimer(4);
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale':
        return 'INSPIRA LENTAMENTE';
      case 'hold-in':
        return 'TRATTIENI LA FORZA';
      case 'exhale':
        return 'ESPIRA IL NEGATIVO';
      case 'hold-out':
        return 'VUOTO & CALMA';
      default:
        return 'PRONTO A RISVEGLIARE LA FORZA';
    }
  };

  const getPhaseSubtext = () => {
    switch (phase) {
      case 'inhale':
        return 'Visualizza te stesso mentre assorbi Pura Forza, Vita ed Energia cosmica radiante.';
      case 'hold-in':
        return 'La Forza Vitale si espande in ogni cellula e facoltà mentale.';
      case 'exhale':
        return 'Visualizza l\'espulsione totale di vecchie condizioni morte, stanchezza e pensieri negativi.';
      case 'hold-out':
        return 'Resta centrato nella sovranità del tuo Essere.';
      default:
        return 'Esegui 5 cicli completi secondo le istruzioni del Maestro Atkinson.';
    }
  };

  const getScaleClass = () => {
    if (phase === 'inhale') return 'scale-125 duration-[4000ms]';
    if (phase === 'hold-in') return 'scale-125 duration-200';
    if (phase === 'exhale') return 'scale-90 duration-[4000ms]';
    if (phase === 'hold-out') return 'scale-90 duration-200';
    return 'scale-100';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-gradient-to-b from-slate-900 via-emerald-950/40 to-slate-950 border border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-emerald-950/80 text-white text-center">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/60 hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Flame className="w-6 h-6 text-emerald-400 animate-pulse" />
          <h2 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300 bg-clip-text text-transparent">
            Respiro della Forza Vitale
          </h2>
        </div>
        <p className="text-xs text-emerald-300/80 mb-6">
          Tecnica 5: Assorbimento di Energia ed Espulsione delle Condizioni Morte
        </p>

        {/* Cycle Progress Tracker */}
        <div className="flex items-center justify-center space-x-2 mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Progresso Cicli:</span>
          {[1, 2, 3, 4, 5].map((c) => (
            <div
              key={c}
              className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center transition-all ${
                cyclesCompleted >= c
                  ? 'bg-emerald-500 text-slate-950 font-black shadow-md shadow-emerald-500/40'
                  : isActive && cyclesCompleted === c - 1
                  ? 'bg-emerald-900/80 text-emerald-300 border border-emerald-400 animate-pulse'
                  : 'bg-slate-800 text-slate-500'
              }`}
            >
              {cyclesCompleted >= c ? '✓' : c}
            </div>
          ))}
        </div>

        {/* Visual Breathing Orb */}
        <div className="relative w-56 h-56 mx-auto my-6 flex items-center justify-center">
          {/* Outer glow waves */}
          <div
            className={`absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 blur-xl transition-transform ease-in-out ${getScaleClass()}`}
          />
          
          {/* Main animated orb */}
          <div
            className={`w-44 h-44 rounded-full border-2 border-emerald-400/60 bg-gradient-to-tr from-emerald-600/40 via-teal-500/30 to-indigo-600/20 backdrop-blur-md flex flex-col items-center justify-center shadow-2xl shadow-emerald-500/30 transition-transform ease-in-out ${getScaleClass()}`}
          >
            <span className="text-3xl font-black text-white">{isActive ? timer : '5x'}</span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-300 mt-1">
              {isActive ? `${phase.toUpperCase()}` : 'CICLI ATKINSON'}
            </span>
          </div>
        </div>

        {/* Phase Text & Instructions */}
        <div className="space-y-1 min-h-[70px] mb-6">
          <h3 className="text-lg font-black text-amber-300 tracking-wide">
            {getPhaseText()}
          </h3>
          <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
            {getPhaseSubtext()}
          </p>
        </div>

        {/* Controls */}
        <div className="space-y-3">
          {!isActive ? (
            <button
              onClick={startBreathing}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-sm sm:text-base flex items-center justify-center space-x-2 shadow-xl shadow-emerald-600/30 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>INIZIA LA SESSIONE "SONO VIVO"</span>
            </button>
          ) : (
            <button
              onClick={stopBreathing}
              className="w-full py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-rose-300 font-bold text-sm flex items-center justify-center space-x-2 border border-rose-500/30"
            >
              <Square className="w-4 h-4 fill-current" />
              <span>Interrompi Sessione</span>
            </button>
          )}

          {cyclesCompleted >= targetCycles && !isActive && (
            <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-center animate-fadeIn">
              <div className="flex items-center justify-center space-x-2 text-emerald-400 font-black text-sm mb-1">
                <CheckCircle2 className="w-5 h-5" />
                <span>Sessione Completata con Successo!</span>
              </div>
              <p className="text-xs text-slate-300">
                La tua riserva vitale è ricaricata. Ripeti ad alta voce: <strong>"SONO VIVO!"</strong> e gettati subito nell'azione.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
