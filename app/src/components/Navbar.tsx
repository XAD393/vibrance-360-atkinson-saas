import React from 'react';
import { Crown, Zap, Flame, Bell, Volume2, VolumeX, ShieldAlert, Sparkles, Compass, CheckSquare, BookOpen, Smile, Settings } from 'lucide-react';
import { UserSettings } from '../types';
import { playTibetanBowl } from '../utils/audio';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  frequencyHz: number;
  streakDays: number;
  settings: UserSettings;
  setSettings: React.Dispatch<React.SetStateAction<UserSettings>>;
  onOpenSOS: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  frequencyHz,
  streakDays,
  settings,
  setSettings,
  onOpenSOS
}) => {
  const toggleAudio = () => {
    const next = !settings.audioEffectsEnabled;
    setSettings(prev => ({ ...prev, audioEffectsEnabled: next }));
    if (next) playTibetanBowl(528);
  };

  const navItems = [
    { id: 'dashboard', label: 'Protocollo Quotidiano', icon: Compass },
    { id: 'techniques', label: 'Le 7 Tecniche', icon: Crown },
    { id: 'tracker', label: 'Tracker Settimanale', icon: CheckSquare },
    { id: 'laughter', label: 'Filosofia del Riso & SOS', icon: Smile },
    { id: 'codex', label: 'Codice & Credo', icon: BookOpen },
    { id: 'settings', label: 'Impostazioni', icon: Settings }
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/80 border-b border-purple-500/20 text-white shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setActiveTab('dashboard')}
          >
            <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 via-purple-600 to-indigo-600 p-[2px] shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <Crown className="w-6 h-6 text-amber-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight bg-gradient-to-r from-amber-300 via-purple-300 to-indigo-200 bg-clip-text text-transparent">
                  VIBRANCE 360
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-purple-900/60 text-purple-300 border border-purple-500/30 hidden md:inline-block">
                  Atkinson SaaS
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Autodominio & Legge di Attrazione Operativa
              </p>
            </div>
          </div>

          {/* Quick Metrics (Frequency & Streak) */}
          <div className="hidden lg:flex items-center space-x-4 bg-slate-900/70 border border-purple-500/20 px-4 py-2 rounded-2xl shadow-inner">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 rounded-xl bg-purple-500/15 border border-purple-500/30">
                <Zap className="w-4 h-4 text-purple-400 animate-bounce" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold tracking-wider text-purple-400">Frequenza Vibrazionale</div>
                <div className="text-sm font-black text-amber-300">{frequencyHz} Hz • {frequencyHz >= 80 ? 'Sovrano' : frequencyHz >= 60 ? 'Positivo' : 'In Riallineamento'}</div>
              </div>
            </div>

            <div className="h-7 w-[1px] bg-slate-800" />

            <div className="flex items-center space-x-2">
              <div className="p-1.5 rounded-xl bg-amber-500/15 border border-amber-500/30">
                <Flame className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold tracking-wider text-amber-400">Dominio Continuo</div>
                <div className="text-sm font-black text-white">{streakDays} Giorni</div>
              </div>
            </div>
          </div>

          {/* Action Buttons & Audio Toggle */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* SOS Emergency Reset Button */}
            <button
              onClick={onOpenSOS}
              className="flex items-center space-x-1.5 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-500/30 hover:scale-105 active:scale-95 transition-all duration-200"
              title="Reset Istantaneo Frequenza Mentale"
            >
              <ShieldAlert className="w-4 h-4 animate-spin-slow text-yellow-300" />
              <span className="hidden sm:inline">SOS Reset Vibratorio</span>
              <span className="sm:hidden">SOS</span>
            </button>

            {/* Audio Toggle */}
            <button
              onClick={toggleAudio}
              className={`p-2 sm:p-2.5 rounded-xl border transition-all duration-200 ${
                settings.audioEffectsEnabled
                  ? 'bg-purple-900/40 border-purple-500/40 text-purple-300 hover:bg-purple-800/50 shadow-md shadow-purple-500/20'
                  : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
              }`}
              title={settings.audioEffectsEnabled ? 'Suoni attivi' : 'Suoni disattivati'}
            >
              {settings.audioEffectsEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1 sm:space-x-2 overflow-x-auto py-2.5 scrollbar-none border-t border-slate-800/60">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-500/30 font-bold scale-[1.02]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
