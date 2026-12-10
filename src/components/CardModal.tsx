"use client";

import React, { useEffect, useState } from "react";
import { AppLang, UI_TEXT } from "@/lib/i18n";
import { PixelClose, PixelPokeball } from "./PixelIcons";
import {
  getCachedCardDetail,
  getCardImageUrl,
  TcgCardDetail,
  TcgCardSummary,
} from "@/lib/tcgdex";

interface CardModalProps {
  card: TcgCardSummary | null;
  lang: AppLang;
  onClose: () => void;
}

export function CardModal({ card, lang, onClose }: CardModalProps) {
  const [detail, setDetail] = useState<TcgCardDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [imgAttempt, setImgAttempt] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const t = UI_TEXT[lang].modal;

  useEffect(() => {
    setImgAttempt(0);
    if (!card) {
      setDetail(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setDetail(null);

    getCachedCardDetail(card.id, lang)
      .then((data) => {
        if (!cancelled && data) setDetail(data);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [card, lang]);

  useEffect(() => {
    if (!card) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [card, onClose]);

  if (!card) return null;

  const displayName = detail?.name || card.name;
  const imageBase = detail?.image || card.image;
  const imgCandidates = imageBase
    ? [
        getCardImageUrl(imageBase, "high", "webp"),
        getCardImageUrl(imageBase, "high", "png"),
        getCardImageUrl(imageBase, "low", "webp"),
      ]
    : [];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="pixel-box bg-[#1B213D] w-full max-w-3xl max-h-[88dvh] flex flex-col overflow-hidden animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Window Title Bar */}
        <div className="bg-[#E3350D] border-b-2 border-[#090B16] px-3 py-2 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <PixelPokeball className="w-4 h-4 shrink-0" />
            <span className="font-pixel text-[10px] sm:text-xs text-white truncate">
              POKÉDEX.EXE — {displayName}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeLabel}
            title="ESC"
            className="pixel-btn bg-[#FFCB05] text-[#090B16] p-1 cursor-pointer"
          >
            <PixelClose className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Window Content */}
        <div className="overflow-y-auto retro-scroll p-4 sm:p-6 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-5 items-start">
          {/* Interactive 3D Holographic Card Image */}
          <div className="flex flex-col items-center">
            {imgCandidates[imgAttempt] ? (
              <div
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const px = (e.clientX - rect.left) / rect.width;
                  const py = (e.clientY - rect.top) / rect.height;
                  setTilt({
                    rx: (0.5 - py) * 18,
                    ry: (px - 0.5) * 20,
                    gx: px * 100,
                    gy: py * 100,
                    active: true,
                  });
                }}
                onMouseLeave={() =>
                  setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })
                }
                style={{
                  transform: `perspective(850px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.active ? 1.04 : 1})`,
                  transition: tilt.active
                    ? "transform 0.06s linear"
                    : "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="relative p-2 bg-[#0F1326] border-2 border-[#090B16] shadow-[6px_6px_0_#090B16] will-change-transform cursor-pointer select-none"
              >
                <div className="relative rounded-lg overflow-hidden">
                  <img
                    src={imgCandidates[imgAttempt]}
                    alt={displayName}
                    onError={() => setImgAttempt((prev) => prev + 1)}
                    className="w-full max-w-[240px] rounded-lg block"
                  />
                  {/* Dynamic Holographic Glare Layer */}
                  <div
                    className="pointer-events-none absolute inset-0 rounded-lg transition-opacity duration-200"
                    style={{
                      opacity: tilt.active ? 0.55 : 0,
                      background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 255, 255, 0.75) 0%, rgba(255, 203, 5, 0.32) 24%, rgba(56, 189, 248, 0.25) 48%, transparent 72%)`,
                      mixBlendMode: "overlay",
                    }}
                  />
                </div>
              </div>
            ) : (
              <div className="w-56 h-80 bg-[#0F1326] border-2 border-[#090B16] flex items-center justify-center font-pixel text-xs text-slate-400">
                {t.noImage}
              </div>
            )}
            <span className="mt-2.5 font-pixel text-[9px] text-[#38BDF8]">
              ID: {card.id.toUpperCase()}
            </span>
          </div>

          {/* Card Stats & Attacks */}
          <div className="flex flex-col gap-3">
            <div className="bg-[#13172B] border-2 border-[#090B16] p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-pixel text-sm sm:text-base text-[#FFCB05]">
                  {displayName}
                </h2>
                {detail?.hp && (
                  <span className="font-pixel text-xs bg-[#E3350D] text-white px-2 py-1 border border-[#090B16]">
                    HP {detail.hp}
                  </span>
                )}
              </div>

              {loading && (
                <p className="mt-2 text-xs sm:text-sm text-[#38BDF8] animate-pulse">
                  {lang === "pt" ? t.translating : t.loading}
                </p>
              )}

              {detail?.autoTranslated && lang === "pt" && (
                <span className="inline-block mt-2 text-[11px] bg-[#1E2547] text-[#38BDF8] px-2 py-0.5 border border-[#090B16]">
                  {t.autoTranslated}
                </span>
              )}

              {detail && (
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  {detail.types && detail.types.length > 0 && (
                    <div className="bg-[#1E2547] px-2.5 py-1.5 border border-[#090B16]">
                      <span className="text-slate-400 block text-[10px]">
                        {t.type}
                      </span>
                      <span className="font-semibold text-[#4ADE80]">
                        {detail.types.join(" / ")}
                      </span>
                    </div>
                  )}
                  {detail.rarity && (
                    <div className="bg-[#1E2547] px-2.5 py-1.5 border border-[#090B16]">
                      <span className="text-slate-400 block text-[10px]">
                        {t.rarity}
                      </span>
                      <span className="font-semibold text-[#FFCB05]">
                        {detail.rarity}
                      </span>
                    </div>
                  )}
                  {detail.set?.name && (
                    <div className="bg-[#1E2547] px-2.5 py-1.5 border border-[#090B16]">
                      <span className="text-slate-400 block text-[10px]">
                        {t.edition}
                      </span>
                      <span className="font-semibold text-white">
                        {detail.set.name}
                      </span>
                    </div>
                  )}
                  {detail.illustrator && (
                    <div className="bg-[#1E2547] px-2.5 py-1.5 border border-[#090B16]">
                      <span className="text-slate-400 block text-[10px]">
                        {t.illustrator}
                      </span>
                      <span className="font-semibold text-slate-200">
                        {detail.illustrator}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {detail?.abilities && detail.abilities.length > 0 && (
              <div className="bg-[#13172B] border-2 border-[#090B16] p-3">
                <h3 className="font-pixel text-[10px] text-[#4ADE80] mb-2">
                  {t.abilities}
                </h3>
                <div className="flex flex-col gap-2">
                  {detail.abilities.map((ab, idx) => (
                    <div
                      key={idx}
                      className="text-xs bg-[#1E2547] p-2.5 border border-[#090B16]"
                    >
                      <span className="font-bold text-[#FFCB05]">{ab.name}</span>
                      {ab.effect && (
                        <p className="text-slate-200 mt-1 leading-relaxed">
                          {ab.effect}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {detail?.attacks && detail.attacks.length > 0 && (
              <div className="bg-[#13172B] border-2 border-[#090B16] p-3">
                <h3 className="font-pixel text-[10px] text-[#38BDF8] mb-2">
                  {t.attacks}
                </h3>
                <div className="flex flex-col gap-2">
                  {detail.attacks.map((atk, idx) => (
                    <div
                      key={idx}
                      className="text-xs bg-[#1E2547] p-2.5 border border-[#090B16]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-white">{atk.name}</span>
                        {atk.damage && (
                          <span className="font-pixel text-[10px] text-[#FFCB05]">
                            {atk.damage}
                          </span>
                        )}
                      </div>
                      {atk.effect && (
                        <p className="text-slate-200 mt-1 leading-relaxed">
                          {atk.effect}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
