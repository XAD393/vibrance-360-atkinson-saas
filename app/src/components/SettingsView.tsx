import React, { useState } from 'react';
import {
  Settings,
  User,
  Volume2,
  Bell,
  Mic,
  Database,
  Download,
  Upload,
  RotateCcw,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserSettings } from '../types';
import { playSuccessChime, playTibetanBowl } from '../utils/audio';

interface SettingsViewProps {
  settings: UserSettings;
  setSettings: React.Dispatch<React.SetStateAction<UserSettings>>;
  onResetAllData: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  setSettings,
  onResetAllData
}) => {
  const [userName, setUserName] = useState(settings.userName);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings((prev) => ({ ...prev, userName }));
    if (settings.audioEffectsEnabled) playSuccessChime();
    confetti({ particleCount: 50, spread: 50 });
  };

  const handleTestChime = () => {
    playTibetanBowl(528);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950/60 to-slate-900 border border-purple-500/30 p-6 sm:p-8 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-500/30">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Impostazioni & Configurazione SaaS
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Personalizza le frequenze sonore, le notifiche orarie e la sincronizzazione del tuo autodominio.
            </p>
          </div>
        </div>
      </div>

      {/* Profile & Plan Tier */}
      <div className="rounded-3xl bg-slate-900/80 border border-purple-500/20 p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-black text-white flex items-center space-x-2">
            <User className="w-5 h-5 text-amber-400" />
            <span>Profilo Utente & Piano SaaS</span>
          </h3>
          <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-black">
            👑 {settings.planTier}
          </span>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Nome Sovrano
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-purple-500/30 focus:border-purple-400 focus:outline-none text-white text-sm"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition-all active:scale-95"
              >
                Salva Nome
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Audio & Affirmation Options */}
      <div className="rounded-3xl bg-slate-900/80 border border-purple-500/20 p-6 sm:p-8 shadow-xl space-y-6">
        <h3 className="text-base font-black text-white flex items-center space-x-2">
          <Volume2 className="w-5 h-5 text-purple-400" />
          <span>Frequenze Sonore & Sintesi Vocale</span>
        </h3>

        <div className="space-y-4">
          
          {/* Sound effects toggle */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
            <div>
              <div className="text-sm font-bold text-white">Effetti Sonori & Campana Tibetana (528 Hz)</div>
              <div className="text-xs text-slate-400">Riproduce frequenze armoniche al completamento delle pratiche.</div>
            </div>
            <input
              type="checkbox"
              checked={settings.audioEffectsEnabled}
              onChange={(e) => {
                setSettings({ ...settings, audioEffectsEnabled: e.target.checked });
                if (e.target.checked) playSuccessChime();
              }}
              className="w-5 h-5 rounded text-purple-600 accent-purple-500 cursor-pointer"
            />
          </div>

          {/* Speech voice toggle */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
            <div>
              <div className="text-sm font-bold text-white">Sintesi Vocale Affermazioni (Web Speech API)</div>
              <div className="text-xs text-slate-400">Proclama ad alta voce le affermazioni con tono regale e saldo.</div>
            </div>
            <input
              type="checkbox"
              checked={settings.speechVoiceEnabled}
              onChange={(e) => setSettings({ ...settings, speechVoiceEnabled: e.target.checked })}
              className="w-5 h-5 rounded text-purple-600 accent-purple-500 cursor-pointer"
            />
          </div>

          {/* Test chime button */}
          <div className="pt-2">
            <button
              onClick={handleTestChime}
              className="px-4 py-2.5 rounded-xl bg-purple-950/50 hover:bg-purple-900/60 border border-purple-500/30 text-purple-300 text-xs font-semibold flex items-center space-x-2 transition-colors"
            >
              <Volume2 className="w-4 h-4 text-amber-300" />
              <span>Test Suono Frequenza Armonica (528 Hz)</span>
            </button>
          </div>

        </div>
      </div>

      {/* Data Management & Backup */}
      <div className="rounded-3xl bg-slate-900/80 border border-purple-500/20 p-6 sm:p-8 shadow-xl space-y-6">
        <h3 className="text-base font-black text-white flex items-center space-x-2">
          <Database className="w-5 h-5 text-indigo-400" />
          <span>Gestione Dati & Reset</span>
        </h3>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-red-950/20 border border-red-500/30">
          <div>
            <div className="text-sm font-bold text-red-300">Ripristino Dati Iniziali</div>
            <div className="text-xs text-slate-400">Cancella i dati correnti e ripristina la configurazione predefinita di Atkinson.</div>
          </div>
          <button
            onClick={onResetAllData}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-md shadow-red-600/30 transition-all active:scale-95 flex items-center space-x-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Dati</span>
          </button>
        </div>
      </div>

    </div>
  );
};
