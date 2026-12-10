"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AppLang, UI_TEXT } from "@/lib/i18n";
import {
  FeaturedCategory,
  getCachedVaultCards,
  TcgCardSummary,
  VaultCardItem,
} from "@/lib/tcgdex";
import { CardThumbnail } from "../CardThumbnail";

interface CardsVaultViewProps {
  lang: AppLang;
  onSelectCard: (card: TcgCardSummary) => void;
}

type CategoryFilter = "populares" | FeaturedCategory;

export function CardsVaultView({ lang, onSelectCard }: CardsVaultViewProps) {
  const [cards, setCards] = useState<VaultCardItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] =
    useState<CategoryFilter>("populares");
  const [retryTick, setRetryTick] = useState(0);

  const t = UI_TEXT[lang].vault;

  useEffect(() => {
    let cancelled = false;

    async function loadVault() {
      setLoading(true);
      setError(null);
      try {
        const loaded = await getCachedVaultCards();
        if (!cancelled) setCards(loaded);
      } catch {
        if (!cancelled) {
          setError(t.error);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadVault();
    return () => {
      cancelled = true;
    };
  }, [retryTick, t.error]);

  const counts = useMemo(() => {
    return {
      populares: cards.length,
      classicas: cards.filter((c) => c.category === "classicas").length,
      "alt-art": cards.filter((c) => c.category === "alt-art").length,
      secretas: cards.filter((c) => c.category === "secretas").length,
    };
  }, [cards]);

  const filteredCards = useMemo(() => {
    if (categoryFilter === "populares") return cards;
    return cards.filter((c) => c.category === categoryFilter);
  }, [cards, categoryFilter]);

  const filters: { id: CategoryFilter; label: string; count: number }[] = [
    { id: "populares", label: t.popular, count: counts.populares },
    { id: "classicas", label: t.classics, count: counts.classicas },
    { id: "alt-art", label: t.altArts, count: counts["alt-art"] },
    { id: "secretas", label: t.secrets, count: counts.secretas },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="pixel-box bg-[#1B213D] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="font-pixel text-xs sm:text-sm text-[#FFCB05]">
            {t.title(loading ? "20" : counts.populares)}
          </h1>
          <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
            {t.subtitlePrefix}{" "}
            <strong className="text-[#38BDF8]">{t.searchBarWord}</strong>{" "}
            {t.subtitleMid}{" "}
            <strong className="text-[#38BDF8]">{t.editionsWord}</strong>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[245px_1fr] gap-4 items-start">
        <aside className="pixel-box bg-[#1B213D] p-3 flex flex-col gap-3 lg:sticky lg:top-0">
          <div className="flex flex-col gap-1.5">
            <span className="font-pixel text-[9px] text-[#38BDF8] mb-0.5">
              {t.filterLabel}
            </span>
            {filters.map((f) => {
              const active = categoryFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCategoryFilter(f.id)}
                  className={`pixel-btn flex items-center justify-between gap-2 text-left px-2.5 py-2 text-xs font-semibold cursor-pointer ${
                    active
                      ? "bg-[#FFCB05] text-[#090B16]"
                      : "bg-[#242C54] text-slate-200 hover:bg-[#2F396B]"
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`font-pixel text-[9px] px-1.5 py-0.5 border border-[#090B16] ${
                      active
                        ? "bg-[#090B16] text-[#FFCB05]"
                        : "bg-[#0F1326] text-[#4ADE80]"
                    }`}
                  >
                    {loading ? "-" : f.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bg-[#0F1326] border border-[#090B16] p-2.5 flex items-center justify-between">
            <span className="font-pixel text-[9px] text-slate-400">
              {t.inVault}
            </span>
            <span className="font-pixel text-xs text-[#4ADE80]">
              {loading ? "..." : `${filteredCards.length}/${counts.populares}`}
            </span>
          </div>
        </aside>

        <section>
          {error && (
            <div className="pixel-box bg-[#7F1D1D] p-4 flex items-center justify-between gap-3">
              <span className="text-xs sm:text-sm text-white">{error}</span>
              <button
                type="button"
                onClick={() => setRetryTick((prev) => prev + 1)}
                className="pixel-btn bg-[#FFCB05] text-[#090B16] px-3 py-1.5 font-pixel text-[9px] cursor-pointer"
              >
                {t.retry}
              </button>
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
              {[...Array(15)].map((_, idx) => (
                <div
                  key={idx}
                  className="aspect-[245/342] bg-[#1E2547] border-2 border-[#090B16] animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
              {filteredCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onSelectCard(card)}
                  className="group relative bg-[#1B213D] border-2 border-[#090B16] p-1.5 shadow-[3px_3px_0_#090B16] hover:border-[#FFCB05] hover:-translate-y-1 transition-all cursor-pointer text-left"
                >
                  <CardThumbnail imageBase={card.image!} name={card.name} />
                  <span className="mt-1.5 block text-xs font-medium text-slate-200 group-hover:text-[#FFCB05] truncate px-0.5">
                    {card.name}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
