import React, { useState } from 'react';
import {
  CheckSquare,
  Check,
  Calendar,
  Sparkles,
  Award,
  Download,
  Share2,
  FileText,
  TrendingUp,
  Flame,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { WeeklyMatrixData, DayOfWeek } from '../types';
import { TECHNIQUES_DATA } from '../data/techniques';
import { playSuccessChime } from '../utils/audio';

interface WeeklyTrackerViewProps {
  matrix: WeeklyMatrixData;
  setMatrix: React.Dispatch<React.SetStateAction<WeeklyMatrixData>>;
  soundEnabled: boolean;
}

export const WeeklyTrackerView: React.FC<WeeklyTrackerViewProps> = ({
  matrix,
  setMatrix,
  soundEnabled
}) => {
  const days: { key: DayOfWeek; label: string }[] = [
    { key: 'L', label: 'Lunedì' },
    { key: 'M', label: 'Martedì' },
    { key: 'Me', label: 'Mercoledì' },
    { key: 'G', label: 'Giovedì' },
    { key: 'V', label: 'Venerdì' },
    { key: 'S', label: 'Sabato' },
    { key: 'D', label: 'Domenica' }
  ];

  const [weeklyNotes, setWeeklyNotes] = useState<{ [techId: number]: string }>({
    1: 'Presenza costante; tono di voce calmo mantenuto.',
    2: 'Sfida 30 giorni completata 6/7 giorni.',
    3: 'Formula "Posso e Voglio" applicata nelle trattative.',
    4: 'Ansia svanita per concentrazione sull\'opposto.',
    5: 'Respiro ritmico mattino e sera.',
    6: 'Pieghe mentali spezzate con "FUORI!".',
    7: '14.5 ore di silenzio operativo registrate.'
  });

  const toggleCheck = (day: DayOfWeek, techId: number) => {
    const currentVal = matrix[day]?.[techId] || false;
    const nextVal = !currentVal;

    setMatrix((prev) => ({
      ...prev,
      [day]: {
        ...(prev[day] || {}),
        [techId]: nextVal
      }
    }));

    if (nextVal && soundEnabled) {
      playSuccessChime();
    }
  };

  // Calculate statistics
  let totalChecked = 0;
  const totalSlots = 7 * 7; // 49

  days.forEach((d) => {
    TECHNIQUES_DATA.forEach((t) => {
      if (matrix[d.key]?.[t.id]) {
        totalChecked++;
      }
    });
  });

  const adherenceRate = Math.round((totalChecked / totalSlots) * 100);

  const exportReport = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify({
      title: 'Report Settimanale Atkinson Thought Vibration',
      adherenceRate: `${adherenceRate}%`,
      matrix,
      weeklyNotes,
      exportedAt: new Date().toISOString()
    }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `atkinson_tracker_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header & Stats Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950/60 to-slate-900 border border-purple-500/30 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-900/50 text-purple-300 border border-purple-500/30 text-xs font-bold uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Matrice Ufficiale Atkinson — Pagina 6</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Tracker Settimanale di Pratica Mentale
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Monitora l'applicazione quotidiana delle 7 Tecniche di Autodominio per cementare le nuove abitudini mentali.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-4 bg-slate-950/70 border border-purple-500/30 p-4 rounded-2xl">
            <div className="text-center px-3">
              <div className="text-[10px] uppercase font-bold text-slate-400">Aderenza Settimanale</div>
              <div className="text-2xl font-black text-amber-300">{adherenceRate}%</div>
            </div>
            <div className="h-8 w-[1px] bg-slate-800" />
            <div className="text-center px-3">
              <div className="text-[10px] uppercase font-bold text-slate-400">Pratiche Effettuate</div>
              <div className="text-2xl font-black text-emerald-400">{totalChecked}/49</div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6 pt-6 border-t border-purple-500/20 flex justify-end">
          <button
            onClick={exportReport}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition-all active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>Esporta Report JSON</span>
          </button>
        </div>
      </div>

      {/* Main Weekly Table (Exact reproduction of PDF) */}
      <div className="rounded-3xl bg-slate-900/80 border border-purple-500/30 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[750px]">
            <thead>
              <tr className="bg-slate-950 border-b border-purple-500/20 text-xs font-bold text-purple-300 uppercase tracking-wider">
                <th className="py-4 px-6 w-1/4">Tecnica da Praticare</th>
                {days.map((d) => (
                  <th key={d.key} className="py-4 px-3 text-center">
                    <span className="font-extrabold text-amber-400">{d.key}</span>
                    <span className="text-[10px] text-slate-400 block lowercase">{d.label.slice(0, 3)}</span>
                  </th>
                ))}
                <th className="py-4 px-6">Note / Stato del Progresso</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm">
              {TECHNIQUES_DATA.map((tech) => {
                let techWeeklyCount = 0;
                days.forEach((d) => {
                  if (matrix[d.key]?.[tech.id]) techWeeklyCount++;
                });

                return (
                  <tr key={tech.id} className="hover:bg-purple-950/15 transition-colors">
                    
                    {/* Technique Name & Category */}
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs"
                          style={{
                            backgroundColor: tech.accentBg,
                            color: tech.color
                          }}
                        >
                          {tech.id}
                        </div>
                        <div>
                          <div className="font-extrabold text-white text-xs sm:text-sm">
                            {tech.name}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {techWeeklyCount}/7 giorni
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Day Checkboxes L M M G V S D */}
                    {days.map((d) => {
                      const isChecked = matrix[d.key]?.[tech.id] || false;
                      return (
                        <td key={d.key} className="py-4 px-3 text-center">
                          <button
                            onClick={() => toggleCheck(d.key, tech.id)}
                            className={`w-8 h-8 rounded-xl border flex items-center justify-center mx-auto transition-all ${
                              isChecked
                                ? 'bg-emerald-500 border-emerald-400 text-slate-950 font-black shadow-md shadow-emerald-500/30 scale-105'
                                : 'bg-slate-950/70 border-slate-800 text-slate-600 hover:border-purple-500/50 hover:bg-slate-900'
                            }`}
                            title={`${tech.name} - ${d.label}`}
                          >
                            {isChecked ? <Check className="w-4 h-4 stroke-[3]" /> : '—'}
                          </button>
                        </td>
                      );
                    })}

                    {/* Notes & Status Input */}
                    <td className="py-4 px-6">
                      <input
                        type="text"
                        value={weeklyNotes[tech.id] || ''}
                        onChange={(e) =>
                          setWeeklyNotes({ ...weeklyNotes, [tech.id]: e.target.value })
                        }
                        placeholder="Annota progressi o stati d'animo..."
                        className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200 placeholder-slate-600 focus:border-purple-400 focus:outline-none"
                      />
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Atkinson Quote Banner at bottom of Tracker */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950/40 via-amber-950/20 to-slate-950 border border-purple-500/30 text-center space-y-2">
        <p className="text-base sm:text-lg font-black text-amber-300 tracking-wide">
          "Agisci oggi come se fossi già l'uomo che desideri diventare."
        </p>
        <p className="text-xs uppercase font-extrabold tracking-widest text-slate-400">
          — William Walker Atkinson (Thought Vibration)
        </p>
      </div>

    </div>
  );
};
