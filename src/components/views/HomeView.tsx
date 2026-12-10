"use client";

import React, { useState } from "react";
import { AppLang, UI_TEXT } from "@/lib/i18n";
import { TcgCardSummary } from "@/lib/tcgdex";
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
  onSelectCard: (card: TcgCardSummary) => void;
  onLogoEasterEgg: () => void;
}

const QUICK_SEARCHES = ["Pikachu", "Charizard", "Umbreon", "Gengar", "Mewtwo", "Lugia"];

const HERO_FLOATING_CARDS: {
  left: TcgCardSummary;
  right: TcgCardSummary;
} = {
  left: {
    id: "base1-4",
    name: "Charizard",
    image: "https://assets.tcgdex.net/en/base/base1/4",
  },
  right: {
    id: "swsh4-188",
    name: "Pikachu VMAX",
    image: "https://assets.tcgdex.net/en/swsh/swsh4/188",
  },
};

const SPARKLES = [
  { top: "14%", left: "18%", delay: "0s", color: "#FFCB05" },
  { top: "24%", right: "20%", delay: "0.6s", color: "#38BDF8" },
  { top: "55%", left: "12%", delay: "1.1s", color: "#4ADE80" },
  { top: "62%", right: "14%", delay: "0.3s", color: "#FFCB05" },
  { top: "18%", left: "42%", delay: "1.4s", color: "#F472B6" },
  { top: "30%", right: "36%", delay: "0.9s", color: "#38BDF8" },
];

export function HomeView({
  lang,
  onNavigate,
  onQuickSearch,
  onSelectCard,
  onLogoEasterEgg,
}: HomeViewProps) {
  const t = UI_TEXT[lang].home;
  const [logoPop, setLogoPop] = useState(false);

  const handleLogoClick = () => {
    setLogoPop(true);
    onLogoEasterEgg();
    setTimeout(() => setLogoPop(false), 320);
  };

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto py-2">
      {/* Main Animated Hero Window */}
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

        {/* Animated Pixel Grid & Sparkles Stage */}
        <div className="relative p-5 sm:p-8 flex flex-col items-center text-center bg-gradient-to-b from-[#1B213D] via-[#151A33] to-[#111528] overflow-hidden">
          {/* Moving retro grid backdrop */}
          <div className="hero-moving-grid pointer-events-none absolute inset-0 opacity-70" />

          {/* Pulsing Energy Aura behind the Logo */}
          <div
            className="pointer-events-none absolute top-14 w-72 h-40 rounded-full blur-3xl animate-aura-pulse"
            style={{
              background:
                "radial-gradient(circle, rgba(255,203,5,0.38) 0%, rgba(56,189,248,0.22) 55%, transparent 75%)",
            }}
          />

          {/* Twinkling Pixel Sparkles */}
          {SPARKLES.map((s, idx) => (
            <span
              key={idx}
              className="pointer-events-none absolute font-pixel text-[10px] animate-sparkle select-none"
              style={{
                top: s.top,
                left: s.left,
                right: s.right,
                color: s.color,
                animationDelay: s.delay,
              }}
            >
              ✦
            </span>
          ))}

          {/* Floating Interactive Showcase Cards (Left & Right on md+) */}
          <button
            type="button"
            onClick={() => onSelectCard(HERO_FLOATING_CARDS.left)}
            title="Charizard — Clique para abrir na PokéDex"
            className="hidden md:block absolute left-6 lg:left-10 top-10 z-10 w-24 lg:w-28 p-1 bg-[#0F1326]/90 border-2 border-[#090B16] shadow-[4px_4px_0_#090B16] hover:border-[#FFCB05] animate-float-card-left cursor-pointer group"
          >
            <div className="card-holo-wrap card-holo-idle rounded-sm">
              <img
                src={`${HERO_FLOATING_CARDS.left.image}/low.webp`}
                alt="Charizard"
                className="w-full rounded-sm block"
              />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectCard(HERO_FLOATING_CARDS.right)}
            title="Pikachu VMAX — Clique para abrir na PokéDex"
            className="hidden md:block absolute right-6 lg:right-10 top-10 z-10 w-24 lg:w-28 p-1 bg-[#0F1326]/90 border-2 border-[#090B16] shadow-[4px_4px_0_#090B16] hover:border-[#38BDF8] animate-float-card-right cursor-pointer group"
          >
            <div className="card-holo-wrap card-holo-idle card-holo-idle-delayed rounded-sm">
              <img
                src={`${HERO_FLOATING_CARDS.right.image}/low.webp`}
                alt="Pikachu VMAX"
                className="w-full rounded-sm block"
              />
            </div>
          </button>

          {/* Interactive Animated Logo */}
          <button
            type="button"
            onClick={handleLogoClick}
            title="PokéTCG Wiki"
            className={`relative z-10 mb-5 cursor-pointer transition-transform duration-200 ${
              logoPop ? "scale-110" : "hover:scale-105"
            }`}
          >
            <img
              src="images/logo.svg"
              alt="Logo PokéTCG Wiki"
              className="w-56 sm:w-72 max-w-full drop-shadow-[0_8px_0_rgba(9,11,22,0.85)] animate-float-slow"
            />
          </button>

          <h1 className="relative z-10 font-pixel text-sm sm:text-lg md:text-xl leading-relaxed text-[#FFCB05] drop-shadow-[3px_3px_0_#090B16] max-w-2xl">
            {t.headline}
          </h1>

          <p className="relative z-10 mt-3 text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            {t.subtitle}
          </p>

          {/* Quick Search Chips */}
          <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-2">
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
          <h2 className="font-pixel text-xs text-[#4ADE80]">
            {t.programsTitle}
            <span className="inline-block ml-1 animate-cursor-blink">_</span>
          </h2>
          <span className="text-xs text-slate-400">{t.programsCount}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => onNavigate("cartas")}
            className="pixel-box hud-card-frame bg-[#1B213D] hover:bg-[#232B4E] p-4 text-left transition-transform hover:-translate-y-1 cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-[#FFCB05] text-[#090B16] border-2 border-[#090B16] flex items-center justify-center shadow-[2px_2px_0_#090B16] group-hover:scale-110 transition-transform">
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
              <div className="w-10 h-10 bg-[#38BDF8] text-[#090B16] border-2 border-[#090B16] flex items-center justify-center shadow-[2px_2px_0_#090B16] group-hover:scale-110 transition-transform">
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
              <div className="w-10 h-10 bg-[#E3350D] text-white border-2 border-[#090B16] flex items-center justify-center shadow-[2px_2px_0_#090B16] group-hover:scale-110 transition-transform">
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
