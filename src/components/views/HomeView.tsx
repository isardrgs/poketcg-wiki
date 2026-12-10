"use client";

import React from "react";
import { AppLang, UI_TEXT } from "@/lib/i18n";
import { OsTab } from "../RetroMonitor";
import {
  PixelCards,
  PixelFolder,
  PixelPokeball,
  PixelSearch,
  PixelTrophy,
} from "../PixelIcons";

interface HomeViewProps {
  lang: AppLang;
  onNavigate: (tab: OsTab) => void;
  onQuickSearch: (term: string) => void;
}

const QUICK_SEARCHES = ["Pikachu", "Charizard", "Umbreon", "Gengar", "Mewtwo", "Lugia"];

export function HomeView({ lang, onNavigate, onQuickSearch }: HomeViewProps) {
  const t = UI_TEXT[lang].home;

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto py-2">
      {/* Main Hero Window */}
      <section className="pixel-box bg-[#1B213D] overflow-hidden">
        <div className="bg-[#3B4CCA] border-b-2 border-[#090B16] px-3 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PixelPokeball className="w-4 h-4" />
            <span className="font-pixel text-[10px] text-white">
              {t.windowTitle}
            </span>
          </div>
          <span className="font-pixel text-[9px] text-[#FFCB05]">
            KANTO-NET READY
          </span>
        </div>

        <div className="p-5 sm:p-8 flex flex-col items-center text-center bg-gradient-to-b from-[#1B213D] to-[#13172B]">
          <img
            src="images/logo.svg"
            alt="Logo PokéTCG Wiki"
            className="w-56 sm:w-72 max-w-full mb-5 drop-shadow-[0_6px_0_rgba(9,11,22,0.8)]"
          />

          <h1 className="font-pixel text-sm sm:text-lg md:text-xl leading-relaxed text-[#FFCB05] drop-shadow-[3px_3px_0_#090B16] max-w-2xl">
            {t.headline}
          </h1>

          <p className="mt-3 text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            {t.subtitle}
          </p>

          {/* Quick Search Chips */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="font-pixel text-[9px] text-[#38BDF8] flex items-center gap-1 mr-1">
              <PixelSearch className="w-3.5 h-3.5" />
              {t.quickSearch}
            </span>
            {QUICK_SEARCHES.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => onQuickSearch(name)}
                className="pixel-btn bg-[#242C54] hover:bg-[#38BDF8] hover:text-[#090B16] text-slate-100 px-2.5 py-1 font-pixel text-[9px] cursor-pointer"
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Desktop Shortcuts Grid */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-pixel text-xs text-[#4ADE80]">{t.programsTitle}</h2>
          <span className="text-xs text-slate-400">{t.programsCount}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => onNavigate("cartas")}
            className="pixel-box hud-card-frame bg-[#1B213D] hover:bg-[#232B4E] p-4 text-left transition-transform hover:-translate-y-1 cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-[#FFCB05] text-[#090B16] border-2 border-[#090B16] flex items-center justify-center shadow-[2px_2px_0_#090B16]">
                <PixelCards className="w-6 h-6" />
              </div>
              <span className="font-pixel text-[8px] px-2 py-0.5 bg-[#0F1326] text-[#FFCB05] border border-[#090B16]">
                CARTAS.EXE
              </span>
            </div>
            <h3 className="font-pixel text-xs text-white group-hover:text-[#FFCB05]">
              {t.vaultTitle}
            </h3>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed">
              {t.vaultDesc}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("edicoes")}
            className="pixel-box hud-card-frame bg-[#1B213D] hover:bg-[#232B4E] p-4 text-left transition-transform hover:-translate-y-1 cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-[#38BDF8] text-[#090B16] border-2 border-[#090B16] flex items-center justify-center shadow-[2px_2px_0_#090B16]">
                <PixelFolder className="w-6 h-6" />
              </div>
              <span className="font-pixel text-[8px] px-2 py-0.5 bg-[#0F1326] text-[#38BDF8] border border-[#090B16]">
                EDICOES.DIR
              </span>
            </div>
            <h3 className="font-pixel text-xs text-white group-hover:text-[#38BDF8]">
              {t.editionsTitle}
            </h3>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed">
              {t.editionsDesc}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("quiz")}
            className="pixel-box hud-card-frame bg-[#1B213D] hover:bg-[#232B4E] p-4 text-left transition-transform hover:-translate-y-1 cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-[#E3350D] text-white border-2 border-[#090B16] flex items-center justify-center shadow-[2px_2px_0_#090B16]">
                <PixelTrophy className="w-6 h-6" />
              </div>
              <span className="font-pixel text-[8px] px-2 py-0.5 bg-[#0F1326] text-[#4ADE80] border border-[#090B16]">
                POKEQUIZ.BAT
              </span>
            </div>
            <h3 className="font-pixel text-xs text-white group-hover:text-[#4ADE80]">
              {t.quizTitle}
            </h3>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed">
              {t.quizDesc}
            </p>
          </button>
        </div>
      </section>
    </div>
  );
}
