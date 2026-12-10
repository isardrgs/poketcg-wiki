"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AppLang, UI_TEXT } from "@/lib/i18n";
import { PixelArrowLeft, PixelClose, PixelSearch } from "../PixelIcons";
import {
  getCachedSetDetail,
  getCachedSets,
  TcgCardSummary,
  TcgSetDetail,
  TcgSetSummary,
} from "@/lib/tcgdex";
import { SetLogo } from "../SetLogo";
import { CardThumbnail } from "../CardThumbnail";

interface EditionsViewProps {
  lang: AppLang;
  onSelectCard: (card: TcgCardSummary) => void;
  onPlayClick: () => void;
}

const CARDS_PAGE_SIZE = 50;

export function EditionsView({
  lang,
  onSelectCard,
  onPlayClick,
}: EditionsViewProps) {
  const [sets, setSets] = useState<TcgSetSummary[]>([]);
  const [loadingSets, setLoadingSets] = useState(true);
  const [errorSets, setErrorSets] = useState<string | null>(null);
  const [setFilter, setSetFilter] = useState("");
  const [retrySetsTick, setRetrySetsTick] = useState(0);

  const [selectedSetId, setSelectedSetId] = useState<string | null>(null);
  const [setDetail, setSetDetail] = useState<TcgSetDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [errorDetail, setErrorDetail] = useState<string | null>(null);
  const [cardFilter, setCardFilter] = useState("");
  const [visibleCardsCount, setVisibleCardsCount] = useState(CARDS_PAGE_SIZE);

  const t = UI_TEXT[lang].editions;

  useEffect(() => {
    let cancelled = false;
    async function loadSets() {
      setLoadingSets(true);
      setErrorSets(null);
      try {
        const merged = await getCachedSets(lang);
        if (!cancelled) setSets(merged);
      } catch {
        if (!cancelled) setErrorSets(t.errorSets);
      } finally {
        if (!cancelled) setLoadingSets(false);
      }
    }
    loadSets();
    return () => {
      cancelled = true;
    };
  }, [lang, retrySetsTick, t.errorSets]);

  useEffect(() => {
    if (!selectedSetId) {
      setSetDetail(null);
      return;
    }
    let cancelled = false;
    async function loadSetDetail() {
      setLoadingDetail(true);
      setErrorDetail(null);
      setCardFilter("");
      setVisibleCardsCount(CARDS_PAGE_SIZE);
      try {
        const detail = await getCachedSetDetail(selectedSetId!, lang);
        if (!cancelled) {
          setSetDetail(detail);
        }
      } catch {
        if (!cancelled) setErrorDetail(t.errorDetail);
      } finally {
        if (!cancelled) setLoadingDetail(false);
      }
    }
    loadSetDetail();
    return () => {
      cancelled = true;
    };
  }, [selectedSetId, lang, t.errorDetail]);

  const filteredSets = useMemo(() => {
    const q = setFilter.trim().toLowerCase();
    if (!q) return sets;
    return sets.filter(
      (s) =>
        s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)
    );
  }, [sets, setFilter]);

  const filteredSetCards = useMemo(() => {
    if (!setDetail?.cards) return [];
    const withImage = setDetail.cards.filter((c) => c.image !== undefined);
    const q = cardFilter.trim().toLowerCase();
    if (!q) return withImage;
    return withImage.filter((c) => c.name.toLowerCase().includes(q));
  }, [setDetail, cardFilter]);

  if (selectedSetId) {
    const visibleCards = filteredSetCards.slice(0, visibleCardsCount);

    return (
      <div className="flex flex-col gap-4">
        <div className="sticky top-0 z-20 pixel-box bg-[#1B213D]/95 backdrop-blur-sm px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                onPlayClick();
                setSelectedSetId(null);
              }}
              className="pixel-btn bg-[#242C54] hover:bg-[#FFCB05] hover:text-[#090B16] text-white px-3 py-1.5 font-pixel text-[9px] sm:text-[10px] flex items-center gap-2 cursor-pointer shrink-0"
            >
              <PixelArrowLeft className="w-3.5 h-3.5" />
              <span>{t.backBtn}</span>
            </button>

            {setDetail && (
              <span className="hidden md:inline font-pixel text-[10px] text-[#FFCB05] truncate">
                {setDetail.name}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 bg-[#0E1224] border-2 border-[#090B16] px-2.5 py-1.5 w-full sm:w-64 focus-within:border-[#38BDF8]">
            <PixelSearch className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
            <input
              type="text"
              value={cardFilter}
              onChange={(e) => setCardFilter(e.target.value)}
              placeholder={t.filterCardPlaceholder}
              className="w-full bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none"
            />
            {cardFilter && (
              <button
                type="button"
                onClick={() => setCardFilter("")}
                aria-label="Clear filter"
                className="text-slate-400 hover:text-[#FFCB05] cursor-pointer"
              >
                <PixelClose className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {setDetail && (
          <div className="pixel-box bg-[#1B213D] p-4 flex flex-col items-center text-center">
            <div className="mb-3 max-w-xs w-full flex justify-center">
              <SetLogo
                id={setDetail.id}
                name={setDetail.name}
                logo={setDetail.logo}
                enLogo={setDetail.enLogo}
                symbol={setDetail.symbol}
                noLogoLabel={t.noLogoApi}
                className="max-h-24 object-contain drop-shadow-[0_4px_0_rgba(9,11,22,0.8)]"
              />
            </div>
            <h1 className="font-pixel text-sm sm:text-base text-[#FFCB05]">
              {setDetail.name}
            </h1>
            {setDetail.cardCount && (
              <p className="text-xs sm:text-sm text-[#38BDF8] mt-1">
                {t.cardsInSet(setDetail.cardCount.total)}
              </p>
            )}
          </div>
        )}

        {errorDetail && (
          <div className="pixel-box bg-[#7F1D1D] p-4 text-center text-xs sm:text-sm text-white">
            {errorDetail}
          </div>
        )}

        {loadingDetail ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {[...Array(15)].map((_, idx) => (
              <div
                key={idx}
                className="aspect-[245/342] bg-[#1E2547] border-2 border-[#090B16] animate-pulse"
              />
            ))}
          </div>
        ) : filteredSetCards.length === 0 ? (
          <div className="pixel-box bg-[#1B213D] p-6 text-center text-xs sm:text-sm text-slate-300">
            {t.noCardsInSet}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {visibleCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onSelectCard(card)}
                  className="group bg-[#1B213D] border-2 border-[#090B16] p-1.5 shadow-[3px_3px_0_#090B16] hover:border-[#FFCB05] hover:-translate-y-1 transition-all cursor-pointer text-left"
                >
                  <CardThumbnail imageBase={card.image!} name={card.name} />
                  <span className="mt-1.5 block text-xs font-medium text-slate-200 group-hover:text-[#FFCB05] truncate px-0.5">
                    {card.name}
                  </span>
                </button>
              ))}
            </div>

            {visibleCardsCount < filteredSetCards.length && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCardsCount((prev) => prev + CARDS_PAGE_SIZE)
                  }
                  className="pixel-btn bg-[#242C54] hover:bg-[#FFCB05] hover:text-[#090B16] text-white px-5 py-2 font-pixel text-[10px] cursor-pointer"
                >
                  {t.loadMore(filteredSetCards.length - visibleCardsCount)}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="pixel-box bg-[#1B213D] p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-pixel text-xs sm:text-sm text-[#FFCB05]">
            {t.dirTitle(loadingSets ? "..." : filteredSets.length)}
          </h1>
          <p className="text-xs text-slate-300 mt-1">{t.dirSubtitle}</p>
        </div>

        <div className="flex items-center gap-2 bg-[#0E1224] border-2 border-[#090B16] px-2.5 py-1.5 sm:w-64 focus-within:border-[#38BDF8]">
          <PixelSearch className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
          <input
            type="text"
            value={setFilter}
            onChange={(e) => setSetFilter(e.target.value)}
            placeholder={t.filterPlaceholder}
            className="w-full bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none"
          />
          {setFilter && (
            <button
              type="button"
              onClick={() => setSetFilter("")}
              aria-label="Clear filter"
              className="text-slate-400 hover:text-[#FFCB05] cursor-pointer"
            >
              <PixelClose className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {errorSets && (
        <div className="pixel-box bg-[#7F1D1D] p-4 flex items-center justify-between gap-3">
          <span className="text-xs sm:text-sm text-white">{errorSets}</span>
          <button
            type="button"
            onClick={() => setRetrySetsTick((prev) => prev + 1)}
            className="pixel-btn bg-[#FFCB05] text-[#090B16] px-3 py-1.5 font-pixel text-[9px] cursor-pointer"
          >
            {t.retry}
          </button>
        </div>
      )}

      {loadingSets ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {[...Array(16)].map((_, idx) => (
            <div
              key={idx}
              className="h-36 bg-[#1E2547] border-2 border-[#090B16] animate-pulse"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {filteredSets.map((set, idx) => (
            <button
              key={set.id}
              type="button"
              onClick={() => {
                onPlayClick();
                setSelectedSetId(set.id);
              }}
              className="pixel-box hud-card-frame bg-[#1B213D] hover:bg-[#252E54] p-4 flex flex-col items-center justify-center gap-2.5 text-center transition-transform hover:-translate-y-1 cursor-pointer group relative"
            >
              {idx < 4 && !setFilter && (
                <span className="absolute top-1.5 right-1.5 font-pixel text-[7px] bg-[#E3350D] text-white px-1.5 py-0.5 border border-[#090B16]">
                  {t.newBadge}
                </span>
              )}
              <SetLogo
                id={set.id}
                name={set.name}
                logo={set.logo}
                enLogo={set.enLogo}
                symbol={set.symbol}
                noLogoLabel={t.noLogoApi}
                className="h-16 max-w-full object-contain group-hover:scale-105 transition-transform"
              />
              <span className="text-xs font-medium text-slate-100 group-hover:text-[#FFCB05] line-clamp-2">
                {set.name}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
