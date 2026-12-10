"use client";

import React, { useEffect, useState } from "react";
import { AppLang, UI_TEXT } from "@/lib/i18n";
import {
  PixelCards,
  PixelClose,
  PixelFolder,
  PixelHome,
  PixelPokeball,
  PixelSearch,
  PixelTrophy,
  PixelVolumeOff,
  PixelVolumeOn,
} from "./PixelIcons";

export type OsTab = "home" | "cartas" | "edicoes" | "quiz" | "busca";
export type HardwareShell = "gameboy" | "pokedex" | "gengar";

interface RetroMonitorProps {
  lang: AppLang;
  onToggleLang: () => void;
  activeTab: OsTab;
  onSelectTab: (tab: OsTab) => void;
  searchQuery: string;
  onSearchSubmit: (term: string) => void;
  onClearSearch: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  cardsInspectedCount: number;
  children: React.ReactNode;
}

const SHELL_STYLES: Record<
  HardwareShell,
  {
    name: string;
    bezelBg: string;
    bezelBorder: string;
    accentBadge: string;
    textColor: string;
  }
> = {
  gameboy: {
    name: "DMG-01",
    bezelBg: "bg-[#E2DDD0]",
    bezelBorder: "border-[#9B9484]",
    accentBadge: "bg-[#8B1E41] text-[#F8FAFC]",
    textColor: "text-[#3B3730]",
  },
  pokedex: {
    name: "POKÉDEX",
    bezelBg: "bg-[#D92B3A]",
    bezelBorder: "border-[#7F111B]",
    accentBadge: "bg-[#1E293B] text-[#FFCB05]",
    textColor: "text-[#FFF5F5]",
  },
  gengar: {
    name: "GENGAR",
    bezelBg: "bg-[#4A3B69]",
    bezelBorder: "border-[#251C38]",
    accentBadge: "bg-[#FFCB05] text-[#090B16]",
    textColor: "text-[#EDE9FE]",
  },
};

export function RetroMonitor({
  lang,
  onToggleLang,
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchSubmit,
  onClearSearch,
  soundEnabled,
  onToggleSound,
  cardsInspectedCount,
  children,
}: RetroMonitorProps) {
  const [inputValue, setInputValue] = useState(searchQuery);
  const [shell, setShell] = useState<HardwareShell>("gameboy");
  const [clock, setClock] = useState("19:96");
  const [showHelp, setShowHelp] = useState(false);
  const [booting, setBooting] = useState(true);

  const t = UI_TEXT[lang];

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setInputValue(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      setClock(`${hh}:${mm}`);
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const currentShell = SHELL_STYLES[shell];

  const cycleShell = () => {
    const order: HardwareShell[] = ["gameboy", "pokedex", "gengar"];
    const next = order[(order.indexOf(shell) + 1) % order.length];
    setShell(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      onSearchSubmit(trimmed);
    }
  };

  const handleResetInput = () => {
    setInputValue("");
    onClearSearch();
  };

  const navItems: { id: OsTab; label: string; icon: React.ReactNode }[] = [
    { id: "home", label: t.nav.home, icon: <PixelHome className="w-3.5 h-3.5" /> },
    { id: "cartas", label: t.nav.vault, icon: <PixelCards className="w-3.5 h-3.5" /> },
    { id: "edicoes", label: t.nav.editions, icon: <PixelFolder className="w-3.5 h-3.5" /> },
    { id: "quiz", label: t.nav.quiz, icon: <PixelTrophy className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="h-dvh w-screen overflow-hidden flex items-center justify-center p-0 md:p-4 lg:p-6 relative">
      {/* Physical CRT Monitor Shell — Locked to viewport height */}
      <div
        className={`w-full max-w-[1280px] h-full flex flex-col md:rounded-xl border-0 md:border-4 ${currentShell.bezelBg} ${currentShell.bezelBorder} md:p-3.5 lg:p-4 md:shadow-[0_24px_60px_rgba(0,0,0,0.75),inset_0_2px_0_rgba(255,255,255,0.45)] transition-colors duration-200 relative overflow-hidden`}
      >
        {/* Top Hardware Bezel Bar (Desktop/Tablet) */}
        <div className="hidden md:flex items-center justify-between mb-2.5 px-1 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4ADE80] border border-[#090B16] animate-led-pulse" />
              <span className={`font-pixel text-[9px] tracking-wider ${currentShell.textColor}`}>
                POWER
              </span>
            </div>

            <div className="flex gap-1 opacity-45">
              {[...Array(6)].map((_, idx) => (
                <span key={idx} className="w-1 h-3 bg-[#090B16] rounded-full" />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`font-pixel text-[9px] px-2 py-0.5 border border-[#090B16] ${currentShell.accentBadge}`}
            >
              POKÉ-CRT 96 • {currentShell.name}
            </span>
            <button
              type="button"
              onClick={cycleShell}
              title={t.monitor.shellTitle}
              className="font-pixel text-[9px] px-2 py-0.5 bg-[#FFCB05] text-[#090B16] border-2 border-[#090B16] shadow-[2px_2px_0_#090B16] hover:brightness-105 active:translate-y-0.5 cursor-pointer"
            >
              {t.monitor.shellBtn}
            </button>
          </div>
        </div>

        {/* Inner CRT Screen Frame */}
        <div className="flex-1 min-h-0 flex flex-col relative bg-[#090B16] p-0.5 md:p-2 md:rounded-lg border-0 md:border-4 border-[#090B16] shadow-[inset_0_0_24px_rgba(0,0,0,0.9)]">
          {/* The Actual PokéOS Screen */}
          <div className="flex-1 min-h-0 relative bg-[#13172B] flex flex-col overflow-hidden md:rounded border border-[#2D3561] animate-crt-on">
            {/* Subtle CRT Scanlines Overlay */}
            <div className="crt-scanlines pointer-events-none absolute inset-0 z-40 opacity-25" />

            {/* Quick Retro PC Boot Screen (900ms, click to skip) */}
            {booting && (
              <div
                onClick={() => setBooting(false)}
                className="absolute inset-0 z-50 bg-[#090B16] flex flex-col items-center justify-center p-6 cursor-pointer"
              >
                <div className="max-w-md w-full border-2 border-[#38BDF8] bg-[#0F1326] p-5 shadow-[6px_6px_0_#000]">
                  <div className="flex items-center gap-2.5 mb-3">
                    <PixelPokeball className="w-5 h-5 animate-bounce" />
                    <span className="font-pixel text-xs text-[#FFCB05]">
                      POKÉ-BIOS v1.996
                    </span>
                  </div>
                  <div className="space-y-1.5 text-xs text-[#4ADE80]">
                    <p>&gt; CHECKING CRT DISPLAY........ OK</p>
                    <p>&gt; CONNECTING TO KANTO-NET..... OK</p>
                    <p className="text-[#38BDF8]">
                      &gt; LAUNCHING POKÉTCG WIKI...
                      <span className="inline-block ml-1 animate-cursor-blink">_</span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* PokéOS Top Window Title Bar */}
            <div className="bg-[#1E2547] border-b-2 border-[#090B16] px-3 py-1.5 flex items-center justify-between gap-2 shrink-0 z-20">
              <div className="flex items-center gap-2 min-w-0">
                <PixelPokeball className="w-4 h-4 shrink-0" />
                <span className="font-pixel text-[10px] sm:text-xs text-[#FFCB05] truncate">
                  PokéOS v1.996 — PokéTCG Wiki
                </span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {/* PT-BR / EN Language Toggle */}
                <button
                  type="button"
                  onClick={onToggleLang}
                  title="Alternar idioma / Switch language (PT-BR / EN)"
                  className="px-2 py-0.5 bg-[#3B4CCA] hover:bg-[#4F61E0] border border-[#090B16] text-white text-[9px] sm:text-[10px] font-pixel cursor-pointer"
                >
                  {lang === "pt" ? "PT-BR" : "EN"}
                </button>

                {/* Help button */}
                <button
                  type="button"
                  onClick={() => setShowHelp((prev) => !prev)}
                  title="Ajuda / Help"
                  className={`px-2 py-0.5 border border-[#090B16] text-[10px] font-pixel cursor-pointer ${
                    showHelp
                      ? "bg-[#FFCB05] text-[#090B16]"
                      : "bg-[#2A3361] hover:bg-[#37427A] text-white"
                  }`}
                >
                  ?
                </button>

                <button
                  type="button"
                  onClick={onToggleSound}
                  title={soundEnabled ? "Mute 8-bit SFX" : "Enable 8-bit SFX"}
                  className="flex items-center gap-1 px-1.5 py-0.5 bg-[#2A3361] hover:bg-[#37427A] border border-[#090B16] text-[#38BDF8] text-[10px] font-pixel cursor-pointer"
                >
                  {soundEnabled ? (
                    <PixelVolumeOn className="w-3.5 h-3.5" />
                  ) : (
                    <PixelVolumeOff className="w-3.5 h-3.5 text-slate-400" />
                  )}
                  <span className="hidden sm:inline">{soundEnabled ? "SFX" : "MUTE"}</span>
                </button>

                <span className="font-pixel text-[10px] text-[#4ADE80] bg-[#0F1326] px-2 py-0.5 border border-[#090B16]">
                  {clock}
                </span>

                <div className="hidden sm:flex items-center gap-1">
                  <span className="w-4 h-4 bg-[#2A3361] border border-[#090B16] flex items-center justify-center font-pixel text-[8px] text-slate-300">
                    _
                  </span>
                  <span className="w-4 h-4 bg-[#E3350D] border border-[#090B16] flex items-center justify-center font-pixel text-[8px] text-white">
                    ×
                  </span>
                </div>
              </div>
            </div>

            {/* Contextual Help Popover */}
            {showHelp && (
              <div className="bg-[#0F1326] border-b-2 border-[#FFCB05] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-200 shrink-0 z-30">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-pixel text-[9px] text-[#FFCB05]">
                    {t.monitor.helpTitle}
                  </span>
                  <span>{t.monitor.helpTip1}</span>
                  <span className="text-slate-500">•</span>
                  <span>
                    {t.monitor.useKey} <strong className="text-white">ESC</strong>{" "}
                    {t.monitor.helpTip2}
                  </span>
                  <span className="text-slate-500">•</span>
                  <span>
                    {t.monitor.clickKey} <strong className="text-white">×</strong>{" "}
                    {t.monitor.helpTip3}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowHelp(false)}
                  className="text-[#38BDF8] hover:underline font-medium cursor-pointer"
                >
                  {t.monitor.close}
                </button>
              </div>
            )}

            {/* OS Navigation & Search Toolbar */}
            <header className="bg-[#181E3B] border-b-2 border-[#090B16] px-3 py-2 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2 shrink-0 z-20">
              <nav className="flex flex-wrap items-center gap-1.5" aria-label="Main navigation">
                {navItems.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectTab(item.id)}
                      className={`pixel-btn flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 font-pixel text-[9px] sm:text-[10px] cursor-pointer ${
                        isActive
                          ? "bg-[#FFCB05] text-[#090B16]"
                          : "bg-[#242C54] text-slate-200 hover:bg-[#2F396B]"
                      }`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              <form onSubmit={handleSubmit} className="flex items-center gap-2 flex-1 lg:max-w-md">
                <div className="flex items-center gap-2 flex-1 bg-[#0E1224] border-2 border-[#090B16] px-2.5 py-1.5 shadow-[inset_2px_2px_0_rgba(0,0,0,0.6)] focus-within:border-[#38BDF8]">
                  <PixelSearch className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={t.monitor.searchPlaceholder}
                    aria-label={t.monitor.searchPlaceholder}
                    className="w-full bg-transparent text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none"
                  />
                  {(inputValue.length > 0 || activeTab === "busca") && (
                    <button
                      type="button"
                      onClick={handleResetInput}
                      title={t.monitor.clearSearchTitle}
                      aria-label={t.monitor.clearSearchTitle}
                      className="text-slate-400 hover:text-[#FFCB05] p-0.5 cursor-pointer shrink-0"
                    >
                      <PixelClose className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="pixel-btn bg-[#E3350D] disabled:opacity-50 disabled:cursor-not-allowed text-white px-3 py-1.5 font-pixel text-[9px] sm:text-[10px] cursor-pointer shrink-0"
                >
                  {t.monitor.searchBtn}
                </button>
              </form>
            </header>

            {/* ONLY THIS AREA SCROLLS */}
            <main className="flex-1 min-h-0 overflow-y-auto retro-scroll p-3 sm:p-5 relative z-10">
              <div key={activeTab} className="animate-window-enter">
                {children}
              </div>
            </main>

            {/* Bottom OS Taskbar / Footer */}
            <footer className="bg-[#181E3B] border-t-2 border-[#090B16] px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 shrink-0 z-20">
              <div className="flex items-center gap-2">
                <span className="inline-block w-2 h-2 bg-[#4ADE80] animate-led-pulse" />
                <span className="text-xs font-medium text-slate-200">
                  C:\POKETCG\{activeTab.toUpperCase()}
                  <span className="animate-cursor-blink">_</span>
                </span>
                <span className="hidden sm:inline text-slate-500">|</span>
                <span className="hidden sm:inline text-xs text-[#38BDF8]">
                  {t.monitor.inspected}: {cardsInspectedCount}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                ©2026 Pokémon. ©1995-2026 Nintendo/Creatures Inc./GAME FREAK inc.
              </p>
            </footer>
          </div>
        </div>

        {/* Bottom Hardware Bezel Chin (Desktop/Tablet) */}
        <div className="hidden md:flex items-center justify-between mt-2.5 px-2 shrink-0">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-white/95 text-[#090B16] px-2.5 py-0.5 rounded-full border-2 border-[#090B16] shadow-[2px_2px_0_#090B16] -rotate-1">
              <PixelPokeball className="w-3.5 h-3.5" />
              <span className="font-pixel text-[8px]">GOTTA CATCH &apos;EM ALL</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className={`font-pixel text-[9px] opacity-80 ${currentShell.textColor}`}>
              STEREO CRT DISPLAY
            </span>
            <div className="w-4 h-4 rounded-full border-2 border-[#090B16] bg-[#94A3B8] shadow-[inset_-2px_-2px_0_rgba(0,0,0,0.3)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
