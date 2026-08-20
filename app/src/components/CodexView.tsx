import React, { useState } from 'react';
import {
  BookOpen,
  Volume2,
  Sparkles,
  Crown,
  Search,
  CheckCircle,
  FileText
} from 'lucide-react';
import { ATKINSON_CREED, TECHNIQUES_DATA } from '../data/techniques';
import { speakAffirmation, playTibetanBowl } from '../utils/audio';

interface CodexViewProps {
  soundEnabled: boolean;
  speechEnabled: boolean;
}

export const CodexView: React.FC<CodexViewProps> = ({
  soundEnabled,
  speechEnabled
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTechniques = TECHNIQUES_DATA.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.keyAffirmation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const readSection = (text: string) => {
    if (soundEnabled) playTibetanBowl(528);
    if (speechEnabled) speakAffirmation(text, 'it');
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 border border-indigo-500/30 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-900/50 text-indigo-300 border border-indigo-500/30 text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>Manuale Completo di William Walker Atkinson (1906)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              La Vibrazione del Pensiero — Guida Pratica
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              "La mente umana funziona sia come trasmettitore che come ricevitore di vibrazioni. Stabilendo un atteggiamento mentale positivo, attiriamo circostanze e pensieri in armonia con il nostro stato dominante."
            </p>
          </div>

          <div className="w-full lg:w-72">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cerca tecniche, formule..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950 border border-indigo-500/30 text-xs text-white placeholder-slate-500 focus:border-indigo-400 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Il Credo Operativo dell'Autore */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-950/30 via-slate-900 to-purple-950/30 border border-amber-500/40 p-6 sm:p-8 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-white">{ATKINSON_CREED.title}</h3>
              <p className="text-xs text-amber-400 font-bold">{ATKINSON_CREED.author}</p>
            </div>
          </div>

          <button
            onClick={() => readSection(ATKINSON_CREED.text)}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold transition-colors"
          >
            <Volume2 className="w-4 h-4" />
            <span>Ascolta Credo</span>
          </button>
        </div>

        <p className="text-sm sm:text-base text-slate-200 leading-relaxed italic bg-slate-950/60 p-5 rounded-2xl border border-slate-800 font-medium">
          "{ATKINSON_CREED.text}"
        </p>
      </div>

      {/* Master Summary Table of the 7 Techniques (PDF Page 5) */}
      <div className="rounded-3xl bg-slate-900/80 border border-purple-500/30 overflow-hidden shadow-2xl">
        <div className="p-6 bg-slate-950 border-b border-purple-500/20">
          <h3 className="text-lg font-black text-white flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>Tabella Riassuntiva: Le Sette Tecniche di Autodominio</span>
          </h3>
          <p className="text-xs text-slate-400">
            Dalla pagina 5 del testo originale.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-slate-950/80 text-[11px] font-bold text-purple-300 uppercase tracking-wider border-b border-slate-800">
                <th className="py-3 px-5">Tecnica</th>
                <th className="py-3 px-5">Affermazione Chiave</th>
                <th className="py-3 px-5">Esercizio Pratico</th>
                <th className="py-3 px-5">Obiettivo Finale</th>
                <th className="py-3 px-3 text-center">Audio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-xs">
              {filteredTechniques.map((tech) => (
                <tr key={tech.id} className="hover:bg-purple-950/20 transition-colors">
                  <td className="py-4 px-5 font-bold text-white whitespace-nowrap">
                    <span className="text-amber-400 mr-2">{tech.id}.</span>
                    {tech.name}
                  </td>
                  <td className="py-4 px-5 text-amber-300 font-bold italic">
                    "{tech.keyAffirmation}"
                  </td>
                  <td className="py-4 px-5 text-slate-300 max-w-xs">
                    {tech.practicalExercise}
                  </td>
                  <td className="py-4 px-5 text-purple-200">
                    {tech.finalObjective}
                  </td>
                  <td className="py-4 px-3 text-center">
                    <button
                      onClick={() => readSection(tech.keyAffirmation)}
                      className="p-1.5 rounded-lg bg-purple-900/50 hover:bg-purple-800 text-purple-300 transition-colors"
                      title="Ascolta affermazione"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Conclusione: La Legge, Non il Caso */}
      <div className="rounded-3xl bg-slate-900/90 border border-purple-500/30 p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex items-center space-x-2 text-purple-400">
          <Sparkles className="w-5 h-5" />
          <h3 className="text-lg sm:text-xl font-black text-white">Conclusione: La Legge, Non il Caso</h3>
        </div>

        <div className="text-xs sm:text-sm text-slate-300 space-y-3 leading-relaxed">
          <p>
            Nell'Universo non esiste il caso: tutto è governato da una <strong>Legge immutabile di causa ed effetto</strong>. La Legge di Attrazione nel mondo del pensiero opera costantemente, che ne siamo consapevoli o meno.
          </p>
          <p>
            Chi si ritiene sfortunato e si aspetta costantemente il fallimento non fa altro che attivare la Legge attirando a sé proprio le condizioni temute. Al contrario, l'individuo che si sintonizza sulla frequenza del <strong>coraggio, della fiducia e del successo</strong> sperimenta una realtà completamente diversa.
          </p>
          <p className="p-4 rounded-2xl bg-slate-950 border border-purple-500/30 text-amber-300 font-semibold italic">
            "Esci alla luce del sole, respira profondamente e ricorda a te stesso che sei un erede dell'Assoluto: possiedi già tutto il potere di cui hai bisogno per plasmare la tua vita."
          </p>
        </div>
      </div>

    </div>
  );
};
