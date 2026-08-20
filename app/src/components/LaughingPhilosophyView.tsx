import React, { useState } from 'react';
import {
  Smile,
  Sun,
  Sparkles,
  Volume2,
  RefreshCw,
  Quote,
  ShieldAlert,
  Heart
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PHILOSOPHY_OF_LAUGHTER } from '../data/techniques';
import { playTibetanBowl, playSuccessChime, speakAffirmation } from '../utils/audio';

interface LaughingPhilosophyViewProps {
  onOpenSOS: () => void;
  soundEnabled: boolean;
  speechEnabled: boolean;
}

export const LaughingPhilosophyView: React.FC<LaughingPhilosophyViewProps> = ({
  onOpenSOS,
  soundEnabled,
  speechEnabled
}) => {
  const [annoyance, setAnnoyance] = useState('');
  const [reframedPerspective, setReframedPerspective] = useState<string | null>(null);

  const handleReframe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annoyance.trim()) return;

    const reframes = [
      `Osserva questa situazione dallo spazio cosmico: sei un erede immortale dell'Assoluto che gestisce un regno intero, e una minuscola fluttuazione terrena non può scuotere il tuo trono regale. Sorridi e vai avanti!`,
      `È solo un granello di polvere sul mantello del tuo Vero Sé! La Legge di Attrazione premia l'animo gaio e imperturbabile. Ridi della sua presunta importanza.`,
      `I microbi mentali della serietà eccessiva tentavano di rubarti energia. Con una bella risata solare, li hai appena sterilizzati! Il tuo potere resta integro.`,
      `Ricorda la massima di Atkinson: 'Segare legna e non dire nulla'. Guarda questa sfida con occhio ironico e lasciala dissolvere nel nulla!`
    ];

    const random = reframes[Math.floor(Math.random() * reframes.length)];
    setReframedPerspective(random);

    if (soundEnabled) playSuccessChime();
    if (speechEnabled) speakAffirmation(random, 'it');
    confetti({ particleCount: 70, spread: 60 });
  };

  const playSolarLaughChime = () => {
    if (soundEnabled) playTibetanBowl(639);
    if (speechEnabled) {
      speakAffirmation("Io sono un erede dell'Assoluto. Il mio riso solare dissolve ogni dogma e timore infondato!", "it");
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-950/40 via-purple-950/50 to-slate-900 border border-amber-500/40 p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-900/40 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
              <Sun className="w-3.5 h-3.5 text-yellow-300 animate-spin-slow" />
              <span>Il Potente Disinfettante Mentale</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {PHILOSOPHY_OF_LAUGHTER.title}
            </h2>
            
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              "Nei momenti di tensione, ricorri alla Filosofia del Riso: l'umorismo è il miglior dono fatto all'uomo e funge da potente disinfettante contro i dogmi opprimenti e le preoccupazioni infondate. Esci alla luce del sole, respira profondamente e ricorda che sei un erede dell'Assoluto."
              <span className="text-amber-400 font-bold ml-1">— W. W. Atkinson</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={playSolarLaughChime}
              className="flex items-center space-x-2 px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm shadow-xl shadow-amber-500/30 hover:scale-105 active:scale-95 transition-all"
            >
              <Volume2 className="w-4 h-4" />
              <span>Attiva Riso Solare & Gong</span>
            </button>

            <button
              onClick={onOpenSOS}
              className="flex items-center space-x-2 px-4 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-rose-600/30 transition-all"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>SOS Emergenza (60s)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Disinfectant Principles Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PHILOSOPHY_OF_LAUGHTER.principles.map((principle, idx) => (
          <div
            key={idx}
            className="p-6 rounded-3xl bg-slate-900/80 border border-amber-500/20 shadow-xl flex flex-col justify-between space-y-4 hover:border-amber-400/40 transition-colors"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 font-black text-sm">
                0{idx + 1}
              </div>
              <h3 className="text-base font-black text-white">{principle.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{principle.text}</p>
            </div>

            <div className="pt-3 border-t border-slate-800 text-[11px] font-semibold text-amber-300 italic">
              "L'Io superiore sorride e regna."
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Tool: Reframer di Assurdità Mentali */}
      <div className="rounded-3xl bg-slate-900/90 border border-purple-500/30 p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-500/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-white">
              Il Disinfettante di Prospettiva (Reframer di Assurdità)
            </h3>
            <p className="text-xs text-slate-400">
              Inserisci qualsiasi contrattempo o motivo di contrarietà: la saggezza di Atkinson lo smonterà con distacco filosofico.
            </p>
          </div>
        </div>

        <form onSubmit={handleReframe} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={annoyance}
              onChange={(e) => setAnnoyance(e.target.value)}
              placeholder="Es. Qualcuno è stato scortese, ritardo su un progetto, contrattempo imprevisto..."
              className="flex-1 px-4 py-3.5 rounded-2xl bg-slate-950 border border-purple-500/30 focus:border-amber-400 focus:outline-none text-white text-xs sm:text-sm placeholder-slate-600"
            />
            <button
              type="submit"
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-purple-600 hover:from-amber-400 hover:to-purple-500 text-slate-950 font-black text-xs sm:text-sm shadow-xl shadow-purple-600/30 transition-all active:scale-95 whitespace-nowrap"
            >
              Sterilizza con il Riso
            </button>
          </div>
        </form>

        {reframedPerspective && (
          <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950/60 to-amber-950/40 border border-amber-500/40 space-y-3 animate-fadeIn">
            <div className="flex items-center space-x-2 text-amber-300 font-bold text-xs uppercase tracking-wider">
              <Quote className="w-4 h-4" />
              <span>Prospettiva del Sovrano Interiore:</span>
            </div>
            <p className="text-sm sm:text-base font-extrabold text-white leading-relaxed">
              "{reframedPerspective}"
            </p>
          </div>
        )}
      </div>

    </div>
  );
};
