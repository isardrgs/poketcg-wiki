"use client";

import React, { useState } from "react";
import { getCardImageUrl } from "@/lib/tcgdex";

interface CardThumbnailProps {
  imageBase: string;
  name: string;
  className?: string;
}

export function CardThumbnail({
  imageBase,
  name,
  className = "w-full rounded-sm block aspect-[245/342] object-cover bg-[#0F1326]",
}: CardThumbnailProps) {
  const urls = [
    getCardImageUrl(imageBase, "low", "webp"),
    getCardImageUrl(imageBase, "low", "png"),
    getCardImageUrl(imageBase, "high", "webp"),
    getCardImageUrl(imageBase, "high", "png"),
  ];
  const [attempt, setAttempt] = useState(0);

  if (attempt >= urls.length) {
    return (
      <div className="w-full aspect-[245/342] bg-[#0F1326] border border-[#2D3561] flex items-center justify-center p-2 text-center text-xs text-slate-400">
        {name}
      </div>
    );
  }

  return (
    <div className="card-holo-wrap rounded-sm">
      <img
        src={urls[attempt]}
        alt={name}
        title={name}
        loading="lazy"
        decoding="async"
        onError={() => setAttempt((prev) => prev + 1)}
        className={className}
      />
    </div>
  );
}
