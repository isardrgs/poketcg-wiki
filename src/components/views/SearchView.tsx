"use client";

import React, { useEffect, useState } from "react";
import { AppLang, UI_TEXT } from "@/lib/i18n";
import { getCachedAllCards, TcgCardSummary } from "@/lib/tcgdex";
import { CardThumbnail } from "../CardThumbnail";
import { PixelArrowLeft, PixelClose } from "../PixelIcons";

interface SearchViewProps {
  lang: AppLang;
  query: string;
  onSelectCard: (card: TcgCardSummary) => void;
  onResetSearch: () => void;
}

const PAGE_SIZE = 40;

export function SearchView({
  lang,
  query,
  onSelectCard,
  onResetSearch,
}: SearchViewProps) {
  const [allMatches, setAllMatches] = useState<TcgCardSummary[]>([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  const t = UI_TEXT[lang].search;

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setAllMatches([]);
      setVisibleCount(PAGE_SIZE);
      return;
    }

    let cancelled = false;
    async function runSearch() {
      setLoading(true);
      setError(null);
      setVisibleCount(PAGE_SIZE);
      try {
        const allCards = await getCachedAllCards(lang);
        if (cancelled) return;
        const lower = trimmed.toLowerCase();
        const matches = allCards.filter((c) =>
          c.name.toLowerCase().includes(lower)
        );
        setAllMatches(matches);
      } catch {
        if (!cancelled) {
          setError(t.error);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    runSearch();
    return () => {
      cancelled = true;
    };
  }, [query, lang, retryTick, t.error]);

  const visibleCards = allMatches.slice(0, visibleCount);

  return (
    <div className="flex flex-col gap-4">
      <div className="sticky top-0 z-20 pixel-box bg-[#1B213D]/95 backdrop-blur-sm px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h1 className="font-pixel text-xs sm:text-sm text-[#FFCB05]">
            {!query.trim()
              ? t.emptyPrompt
              : loading
                ? t.searching(query)
                : allMatches.length === 0
                  ? t.noResultsTitle(query)
                  : t.resultsTitle(allMatches.length, query)}
          </h1>
          {!loading && allMatches.length > 0 && (
            <span className="text-xs text-slate-300">
              {t.showingCount(visibleCards.length, allMatches.length)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onResetSearch}
          className="pixel-btn bg-[#242C54] hover:bg-[#FFCB05] hover:text-[#090B16] text-white px-3 py-1.5 font-pixel text-[9px] flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <PixelArrowLeft className="w-3.5 h-3.5" />
          <span>{t.clearBtn}</span>
        </button>
      </div>

      {error && (
        <div className="pixel-box bg-[#7F1D1D] p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs sm:text-sm text-white font-medium">{error}</span>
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
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {[...Array(15)].map((_, idx) => (
            <div
              key={idx}
              className="aspect-[245/342] bg-[#1E2547] border-2 border-[#090B16] animate-pulse"
            />
          ))}
        </div>
      ) : allMatches.length === 0 && query.trim() && !error ? (
        <div className="pixel-box bg-[#1B213D] p-8 flex flex-col items-center text-center gap-3">
          <p className="text-sm text-slate-200">{t.noResultsHint(query)}</p>
          <button
            type="button"
            onClick={onResetSearch}
            className="pixel-btn bg-[#E3350D] text-white px-4 py-2 font-pixel text-[10px] flex items-center gap-1.5 cursor-pointer"
          >
            <PixelClose className="w-3 h-3" />
            <span>{t.backDefaultBtn}</span>
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {visibleCards.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectCard(card)}
                className="group bg-[#1B213D] border-2 border-[#090B16] p-1.5 shadow-[3px_3px_0_#090B16] hover:border-[#38BDF8] hover:-translate-y-1 transition-all cursor-pointer text-left"
              >
                <CardThumbnail imageBase={card.image!} name={card.name} />
                <span className="mt-1.5 block text-xs font-medium text-slate-200 group-hover:text-[#38BDF8] truncate px-0.5">
                  {card.name}
                </span>
              </button>
            ))}
          </div>

          {visibleCount < allMatches.length && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="pixel-btn bg-[#242C54] hover:bg-[#38BDF8] hover:text-[#090B16] text-white px-5 py-2 font-pixel text-[10px] cursor-pointer"
              >
                {t.loadMore(allMatches.length - visibleCount)}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
