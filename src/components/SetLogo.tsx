"use client";

import React, { useMemo, useState } from "react";
import { getSetLogoCandidates } from "@/lib/tcgdex";
import { PixelPokeball } from "./PixelIcons";

interface SetLogoProps {
  id: string;
  name: string;
  logo?: string;
  enLogo?: string;
  symbol?: string;
  noLogoLabel?: string;
  className?: string;
}

export function SetLogo({
  id,
  name,
  logo,
  enLogo,
  symbol,
  noLogoLabel = "SEM LOGO NA API",
  className = "h-16 max-w-full object-contain",
}: SetLogoProps) {
  const candidates = useMemo(
    () => getSetLogoCandidates({ id, logo, enLogo, symbol }),
    [id, logo, enLogo, symbol]
  );
  const [attempt, setAttempt] = useState(0);

  if (attempt >= candidates.length) {
    return (
      <div className="h-16 w-full flex flex-col items-center justify-center gap-1.5 bg-[#0F1326] border-2 border-[#090B16] px-2">
        <PixelPokeball className="w-6 h-6" />
        <span className="font-pixel text-[8px] text-[#FFCB05] tracking-wider uppercase">
          {id} • {noLogoLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={candidates[attempt]}
      alt={`Logo ${name}`}
      loading="lazy"
      decoding="async"
      onError={() => setAttempt((prev) => prev + 1)}
      className={className}
    />
  );
}
