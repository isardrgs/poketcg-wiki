"use client";

import React, { useEffect, useState } from "react";
import { AppLang } from "@/lib/i18n";
import { OsTab, RetroMonitor } from "@/components/RetroMonitor";
import { CardModal } from "@/components/CardModal";
import { HomeView } from "@/components/views/HomeView";
import { CardsVaultView } from "@/components/views/CardsVaultView";
import { SearchView } from "@/components/views/SearchView";
import { EditionsView } from "@/components/views/EditionsView";
import { QuizView } from "@/components/views/QuizView";
import { prefetchCardsIndex, TcgCardSummary } from "@/lib/tcgdex";
import { playRetroBeep } from "@/lib/sound";

export default function PokeOsApp() {
  const [lang, setLang] = useState<AppLang>("pt");
  const [activeTab, setActiveTab] = useState<OsTab>("home");
  const [previousTab, setPreviousTab] = useState<OsTab>("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedCard, setSelectedCard] = useState<TcgCardSummary | null>(null);
  const [cardsInspectedCount, setCardsInspectedCount] = useState(0);

  useEffect(() => {
    prefetchCardsIndex(lang);
  }, [lang]);

  const handleToggleLang = () => {
    playRetroBeep("click", soundEnabled);
    setLang((prev) => (prev === "pt" ? "en" : "pt"));
  };

  const handleSelectTab = (tab: OsTab) => {
    playRetroBeep("click", soundEnabled);
    if (tab !== "busca") {
      setPreviousTab(tab);
    }
    setActiveTab(tab);
  };

  const handleSearchSubmit = (term: string) => {
    playRetroBeep("open", soundEnabled);
    if (activeTab !== "busca") {
      setPreviousTab(activeTab);
    }
    setSearchQuery(term);
    setActiveTab("busca");
  };

  const handleClearSearch = () => {
    playRetroBeep("click", soundEnabled);
    setSearchQuery("");
    if (activeTab === "busca") {
      setActiveTab(previousTab === "busca" ? "home" : previousTab);
    }
  };

  const handleSelectCard = (card: TcgCardSummary) => {
    playRetroBeep("open", soundEnabled);
    setSelectedCard(card);
    setCardsInspectedCount((prev) => prev + 1);
  };

  return (
    <>
      <RetroMonitor
        lang={lang}
        onToggleLang={handleToggleLang}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        searchQuery={searchQuery}
        onSearchSubmit={handleSearchSubmit}
        onClearSearch={handleClearSearch}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        cardsInspectedCount={cardsInspectedCount}
      >
        {activeTab === "home" && (
          <HomeView
            lang={lang}
            onNavigate={handleSelectTab}
            onQuickSearch={handleSearchSubmit}
            onSelectCard={handleSelectCard}
            onLogoEasterEgg={() => playRetroBeep("success", soundEnabled)}
          />
        )}

        {activeTab === "cartas" && (
          <CardsVaultView lang={lang} onSelectCard={handleSelectCard} />
        )}

        {activeTab === "edicoes" && (
          <EditionsView
            lang={lang}
            onSelectCard={handleSelectCard}
            onPlayClick={() => playRetroBeep("click", soundEnabled)}
          />
        )}

        {activeTab === "busca" && (
          <SearchView
            lang={lang}
            query={searchQuery}
            onSelectCard={handleSelectCard}
            onResetSearch={handleClearSearch}
          />
        )}

        {activeTab === "quiz" && (
          <QuizView
            lang={lang}
            onAnswerFeedback={(correct) =>
              playRetroBeep(correct ? "success" : "error", soundEnabled)
            }
          />
        )}
      </RetroMonitor>

      <CardModal
        card={selectedCard}
        lang={lang}
        onClose={() => {
          playRetroBeep("click", soundEnabled);
          setSelectedCard(null);
        }}
      />
    </>
  );
}
