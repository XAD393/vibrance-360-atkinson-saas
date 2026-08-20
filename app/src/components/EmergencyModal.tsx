import React, { useState, useEffect } from 'react';
import { ShieldAlert, X, Sparkles, Volume2, CheckCircle2, ArrowRight, Flame, Smile } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playFuoriSound, playSuccessChime, speakAffirmation, playTibetanBowl } from '../utils/audio';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRestoreFrequency: () => void;
  soundEnabled: boolean;
  speechEnabled: boolean;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({
  isOpen,
  onClose,
  onRestoreFrequency,
  soundEnabled,
  speechEnabled
}) => {
  const [step, setStep] = useState<number>(1);
  const [unwantedThought, setUnwantedThought] = useState<string>('');
  const [isBlasted, setIsBlasted] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setUnwantedThought('');
      setIsBlasted(false);
      if (soundEnabled) playTibetanBowl(432);
    }
  }, [isOpen, soundEnabled]);

  if (!isOpen) return null;

  const handleBlastThought = () => {
    setIsBlasted(true);
    if (soundEnabled) playFuoriSound();
    if (speechEnabled) speakAffirmation("FUORI! SCIÒ! Questo pensiero non ha potere sul mio Vero Sé!", "it");
    setTimeout(() => {
      setStep(2);
    }, 1200);
  };

  const handleStep2Next = () => {
    if (soundEnabled) playTibetanBowl(528);
    setStep(3);
  };

  const handleStep3Next = () => {
    if (soundEnabled) playSuccessChime();
    if (speechEnabled) speakAffirmation("Affermo il Dominio del mio Vero Sé! Posso e Voglio! Sono Vivo!", "it");
    
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    onRestoreFrequency();
    setStep(4);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl bg-gradient-to-b from-slate-900 via-slate-900 to-purple-950/90 border border-purple-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-900/50 text-white overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/60 hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 rounded-2xl bg-red-500/20 border border-red-500/40 text-red-400">
            <ShieldAlert className="w-7 h-7 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-red-400 via-amber-300 to-purple-300 bg-clip-text text-transparent">
              SOS Reset Vibratorio
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Protocollo Atkinsoniano di Debellazione Rapida (60 Secondi)
            </p>
          </div>
        </div>

        {/* Step Progress Dots */}
        <div className="flex items-center justify-between mb-8 px-2">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-xs transition-all ${
                  step === s
                    ? 'bg-purple-600 text-white ring-4 ring-purple-500/30 scale-110'
                    : step > s
                    ? 'bg-emerald-500 text-slate-950 font-black'
                    : 'bg-slate-800 text-slate-500'
                }`}
              >
                {step > s ? '✓' : s}
              </div>
              {s < 4 && (
                <div
                  className={`h-1 flex-1 mx-2 rounded-full transition-all ${
                    step > s ? 'bg-emerald-500' : 'bg-slate-800'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        {step === 1 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="p-4 rounded-2xl bg-red-950/40 border border-red-500/30">
              <h3 className="text-sm font-bold uppercase tracking-wider text-red-400 mb-1">
                Fase 1: Il Comando Repentino (Tecnica 6)
              </h3>
              <p className="text-xs text-slate-300">
                Identifica il pensiero negativo, l'ira, la gelosia o il lamento che vuole formare una piega mentale nel tuo cervello.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Quale pensiero o stato d'animo inferiore stai sperimentando?
              </label>
              <input
                type="text"
                value={unwantedThought}
                onChange={(e) => setUnwantedThought(e.target.value)}
                placeholder="Es. Ansia per una scadenza, senso di inadeguatezza, rabbia..."
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-purple-500/30 focus:border-red-400 focus:outline-none text-white text-sm placeholder-slate-600"
              />
            </div>

            <button
              onClick={handleBlastThought}
              disabled={isBlasted}
              className={`w-full py-4 rounded-2xl font-black text-base flex items-center justify-center space-x-2 shadow-xl transition-all ${
                isBlasted
                  ? 'bg-red-500 text-white scale-95'
                  : 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white hover:scale-[1.02] active:scale-95 shadow-red-600/30'
              }`}
            >
              <Flame className="w-5 h-5" />
              <span>{isBlasted ? 'ESPULSIONE IN CORSO...' : 'GRIDA MENTALMENTE: "FUORI! SCIÒ!"'}</span>
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30">
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-1">
                Fase 2: La Legge di James — Azione Fisica del Contrario
              </h3>
              <p className="text-xs text-slate-300">
                La mente segue il corpo. Esegui a freddo i movimenti fisici della disposizione sovrana.
              </p>
            </div>

            <div className="space-y-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
              <label className="flex items-center space-x-3 text-xs sm:text-sm text-slate-200 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-purple-600 accent-purple-500" />
                <span><strong>Distendi la fronte:</strong> Rilascia subito i muscoli attorno agli occhi e alle sopracciglia.</span>
              </label>
              <label className="flex items-center space-x-3 text-xs sm:text-sm text-slate-200 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-purple-600 accent-purple-500" />
                <span><strong>Raddrizza il busto:</strong> Apri le spalle come un Re sul proprio trono interiore.</span>
              </label>
              <label className="flex items-center space-x-3 text-xs sm:text-sm text-slate-200 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-purple-600 accent-purple-500" />
                <span><strong>Voce & Tonalità Maggiore:</strong> Abbassa la voce ed accenna un sorriso calmo e imperturbabile.</span>
              </label>
            </div>

            <button
              onClick={handleStep2Next}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-600 to-indigo-600 hover:from-amber-500 hover:to-indigo-500 text-white font-bold text-sm flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20"
            >
              <span>Ho Allineato la Fisiologia</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5 animate-fadeIn text-center">
            <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 text-left">
              <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-400 mb-1">
                Fase 3: Proclamazione del Vero Sé & Coraggio
              </h3>
              <p className="text-xs text-slate-300">
                Ripeti ad alta voce o nel profondo del tuo essere la formula sovrana di Atkinson:
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-tr from-purple-900/40 to-slate-900 border border-purple-500/40 space-y-3">
              <p className="text-lg sm:text-xl font-black text-amber-300 tracking-wide">
                "Affermo il Dominio del mio Vero Sé!"
              </p>
              <p className="text-base sm:text-lg font-extrabold text-white">
                "POSSO E VOGLIO. SONO PIENO DI CORAGGIO!"
              </p>
              <p className="text-xs text-purple-300 italic">
                (I Am Asserting the Mastery of My Real Self • I Can and I Will)
              </p>
            </div>

            <button
              onClick={handleStep3Next}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-base flex items-center justify-center space-x-2 shadow-xl shadow-emerald-500/30 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <span>SIGILLA IL DOMINIO & RIPRISTINA FREQUENZA (100 Hz)</span>
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 text-center animate-fadeIn py-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-2xl font-black text-white">Frequenza Sovrana Ripristinata!</h3>
              <p className="text-sm text-slate-300 mt-2 max-w-md mx-auto">
                La piega mentale negativa è stata sciolta. Sei polarizzato sul successo, la vitalità e il coraggio dell'Assoluto.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-purple-500/30 text-xs text-amber-300 font-medium">
              "Agisci oggi come se fossi già l'uomo che desideri diventare." — W. W. Atkinson
            </div>

            <button
              onClick={onClose}
              className="w-full py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-lg shadow-purple-600/30"
            >
              Ritorna all'Opera nel Sacro Silenzio
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
