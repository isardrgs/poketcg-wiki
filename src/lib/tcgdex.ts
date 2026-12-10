import TCGdex from "@tcgdex/sdk";
import { AppLang } from "./i18n";

export interface TcgCardSummary {
  id: string;
  localId?: string;
  name: string;
  image?: string;
}

export interface TcgCardAttack {
  name: string;
  cost?: string[];
  damage?: string | number;
  effect?: string;
}

export interface TcgCardAbility {
  type?: string;
  name: string;
  effect?: string;
}

export interface TcgCardDetail extends TcgCardSummary {
  hp?: number;
  types?: string[];
  rarity?: string;
  category?: string;
  stage?: string;
  illustrator?: string;
  autoTranslated?: boolean;
  set?: {
    id: string;
    name: string;
    logo?: string;
  };
  attacks?: TcgCardAttack[];
  abilities?: TcgCardAbility[];
}

export interface TcgSetSummary {
  id: string;
  name: string;
  logo?: string;
  enLogo?: string;
  symbol?: string;
  cardCount?: {
    total: number;
    official?: number;
  };
}

export interface TcgSetDetail extends TcgSetSummary {
  releaseDate?: string;
  cards: TcgCardSummary[];
}

export const tcgdexPt = new TCGdex("pt");
export const tcgdexEn = new TCGdex("en");

export type FeaturedCategory = "classicas" | "alt-art" | "secretas";

export interface VaultCardEntry {
  id: string;
  category: FeaturedCategory;
}

export interface VaultCardItem extends TcgCardSummary {
  category: FeaturedCategory;
}

export const VAULT_CARDS: VaultCardEntry[] = [
  { id: "base1-4", category: "classicas" },
  { id: "base1-2", category: "classicas" },
  { id: "base1-15", category: "classicas" },
  { id: "base1-10", category: "classicas" },
  { id: "base1-6", category: "classicas" },
  { id: "neo1-9", category: "classicas" },
  { id: "neo1-1", category: "classicas" },
  { id: "neo1-17", category: "classicas" },
  { id: "swsh7-215", category: "alt-art" },
  { id: "swsh7-218", category: "alt-art" },
  { id: "swsh11-186", category: "alt-art" },
  { id: "swsh12-186", category: "alt-art" },
  { id: "swsh8-271", category: "alt-art" },
  { id: "swsh10-172", category: "alt-art" },
  { id: "swsh9-166", category: "alt-art" },
  { id: "swsh6-201", category: "alt-art" },
  { id: "sm9-170", category: "alt-art" },
  { id: "swsh4-188", category: "secretas" },
  { id: "swsh3-20", category: "secretas" },
  { id: "sm3-150", category: "secretas" },
];

export function getCardImageUrl(
  imageBase: string,
  quality: "high" | "low" = "low",
  ext: "webp" | "png" = "webp"
) {
  return `${imageBase}/${quality}.${ext}`;
}

export function getSetLogoCandidates(set: {
  id?: string;
  logo?: string;
  enLogo?: string;
  symbol?: string;
}): string[] {
  const urls: string[] = [];
  if (set.logo) {
    urls.push(`${set.logo}.webp`);
    urls.push(`${set.logo}.png`);
  }
  if (set.enLogo && set.enLogo !== set.logo) {
    urls.push(`${set.enLogo}.webp`);
    urls.push(`${set.enLogo}.png`);
  }
  if (set.id === "30th") {
    urls.push("https://assets.tcgdex.net/pt/me/30th/logo.png");
    urls.push("https://assets.tcgdex.net/en/me/30th/logo.png");
  } else if (set.id === "30th-c") {
    urls.push("https://assets.tcgdex.net/pt/me/30th-c/logo.png");
    urls.push("https://assets.tcgdex.net/en/me/30th-c/logo.png");
    urls.push("https://assets.tcgdex.net/pt/me/30th/logo.png");
  } else if (set.id === "me06") {
    urls.push("https://assets.tcgdex.net/pt/me/me06/logo.webp");
    urls.push("https://assets.tcgdex.net/pt/me/me06/logo.png");
    urls.push("https://assets.tcgdex.net/en/me/me06/logo.png");
  }
  if (set.symbol) {
    urls.push(`${set.symbol}.png`);
    urls.push(`${set.symbol}.webp`);
  }
  return urls;
}

// ==========================================
// AUTOMATIC EN -> PT-BR TRANSLATION HELPERS
// ==========================================

const TYPE_PT_MAP: Record<string, string> = {
  Fire: "Fogo",
  Water: "Água",
  Grass: "Planta",
  Lightning: "Elétrico",
  Psychic: "Psíquico",
  Fighting: "Lutador",
  Darkness: "Noturno",
  Metal: "Metálico",
  Fairy: "Fada",
  Dragon: "Dragão",
  Colorless: "Incolor",
};

const RARITY_PT_MAP: Record<string, string> = {
  Common: "Comum",
  Uncommon: "Incomum",
  Rare: "Rara",
  "Rare Holo": "Rara Holográfica",
  "Holo Rare": "Rara Holográfica",
  "Rare Holo EX": "Rara Holográfica EX",
  "Rare Holo GX": "Rara Holográfica GX",
  "Rare Holo V": "Rara Holográfica V",
  "Rare Holo VMAX": "Rara Holográfica VMAX",
  "Ultra Rare": "Ultra Rara",
  "Secret Rare": "Rara Secreta",
  "Double Rare": "Rara Dupla",
  "Illustration Rare": "Rara Ilustração",
  "Special Illustration Rare": "Rara Ilustração Especial",
  "Hyper Rare": "Hiper Rara",
  Promo: "Promocional",
};

const textTranslationCache = new Map<string, string>();

async function translateEnToPt(text: string): Promise<string> {
  const trimmed = text.trim();
  if (!trimmed) return text;
  if (textTranslationCache.has(trimmed)) {
    return textTranslationCache.get(trimmed)!;
  }
  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        trimmed
      )}&langpair=en|pt-BR`
    );
    if (!res.ok) return text;
    const data = await res.json();
    const translated = data?.responseData?.translatedText;
    if (typeof translated === "string" && translated.trim().length > 0) {
      textTranslationCache.set(trimmed, translated);
      return translated;
    }
    return text;
  } catch {
    return text;
  }
}

async function translateCardDetailToPt(
  card: TcgCardDetail
): Promise<TcgCardDetail> {
  const types = card.types?.map((t) => TYPE_PT_MAP[t] || t);
  const rarity = card.rarity ? RARITY_PT_MAP[card.rarity] || card.rarity : undefined;

  const attacks = card.attacks
    ? await Promise.all(
        card.attacks.map(async (atk) => ({
          ...atk,
          name: await translateEnToPt(atk.name),
          effect: atk.effect ? await translateEnToPt(atk.effect) : undefined,
        }))
      )
    : undefined;

  const abilities = card.abilities
    ? await Promise.all(
        card.abilities.map(async (ab) => ({
          ...ab,
          name: await translateEnToPt(ab.name),
          effect: ab.effect ? await translateEnToPt(ab.effect) : undefined,
        }))
      )
    : undefined;

  return {
    ...card,
    types,
    rarity,
    attacks,
    abilities,
    autoTranslated: true,
  };
}

// ==========================================
// IN-MEMORY CACHES FOR INSTANT NAVIGATION & SEARCH
// ==========================================

const cardsCache: Record<AppLang, Promise<TcgCardSummary[]> | null> = {
  pt: null,
  en: null,
};
const setsCache: Record<AppLang, Promise<TcgSetSummary[]> | null> = {
  pt: null,
  en: null,
};
let vaultPromise: Promise<VaultCardItem[]> | null = null;

const setDetailCache = new Map<string, TcgSetDetail>();
const cardDetailCache = new Map<string, TcgCardDetail>();

const EXTRA_RECENT_SET_IDS = new Set(["30th", "30th-c", "me06"]);

export function getCachedAllCards(lang: AppLang): Promise<TcgCardSummary[]> {
  if (!cardsCache[lang]) {
    const sdk = lang === "pt" ? tcgdexPt : tcgdexEn;
    cardsCache[lang] = (sdk.fetchCards() as Promise<TcgCardSummary[]>)
      .then((list) => list.filter((c) => Boolean(c.name && c.image)))
      .catch((err) => {
        cardsCache[lang] = null;
        throw err;
      });
  }
  return cardsCache[lang]!;
}

export function prefetchCardsIndex(lang: AppLang = "pt") {
  if (typeof window !== "undefined") {
    void getCachedAllCards(lang).catch(() => {});
  }
}

export function getCachedSets(lang: AppLang): Promise<TcgSetSummary[]> {
  if (!setsCache[lang]) {
    const primarySdk = lang === "pt" ? tcgdexPt : tcgdexEn;
    const secondarySdk = lang === "pt" ? tcgdexEn : tcgdexPt;

    setsCache[lang] = Promise.all([
      primarySdk.fetchSets() as Promise<TcgSetSummary[]>,
      (secondarySdk.fetchSets() as Promise<TcgSetSummary[]>).catch(() => []),
    ])
      .then(([primarySets, secondarySets]) => {
        const secondaryMap = new Map<string, TcgSetSummary>();
        for (const s of secondarySets) {
          secondaryMap.set(s.id, s);
        }

        const filtered: TcgSetSummary[] = primarySets
          .filter((s) => s.logo !== undefined || EXTRA_RECENT_SET_IDS.has(s.id))
          .map((s) => {
            const alt = secondaryMap.get(s.id);
            return {
              ...s,
              enLogo: lang === "pt" ? alt?.logo : s.logo,
              symbol: s.symbol || alt?.symbol,
            };
          });

        return filtered.reverse();
      })
      .catch((err) => {
        setsCache[lang] = null;
        throw err;
      });
  }
  return setsCache[lang]!;
}

export function getCachedVaultCards(): Promise<VaultCardItem[]> {
  if (!vaultPromise) {
    vaultPromise = Promise.allSettled(
      VAULT_CARDS.map(async (entry) => {
        const data = (await tcgdexEn.card.get(entry.id)) as TcgCardSummary | null;
        if (data && data.image) {
          return { ...data, category: entry.category } as VaultCardItem;
        }
        return null;
      })
    )
      .then((results) => {
        const loaded: VaultCardItem[] = [];
        for (const res of results) {
          if (res.status === "fulfilled" && res.value) {
            loaded.push(res.value);
          }
        }
        return loaded;
      })
      .catch((err) => {
        vaultPromise = null;
        throw err;
      });
  }
  return vaultPromise;
}

export async function getCachedSetDetail(
  setId: string,
  lang: AppLang
): Promise<TcgSetDetail | null> {
  const key = `${lang}:${setId}`;
  if (setDetailCache.has(key)) {
    return setDetailCache.get(key)!;
  }

  const primary = lang === "pt" ? tcgdexPt : tcgdexEn;
  const fallback = lang === "pt" ? tcgdexEn : tcgdexPt;

  let detail = (await primary.set.get(setId)) as TcgSetDetail | null;
  if (!detail || !detail.cards || detail.cards.length === 0) {
    const altDetail = (await fallback.set.get(setId)) as TcgSetDetail | null;
    if (altDetail) detail = altDetail;
  }

  if (detail) {
    try {
      const sets = await getCachedSets(lang);
      const found = sets.find((s) => s.id === setId);
      if (found?.enLogo) {
        detail = { ...detail, enLogo: found.enLogo };
      }
    } catch {
      // ignore
    }
    setDetailCache.set(key, detail);
  }
  return detail;
}

export async function getCachedCardDetail(
  cardId: string,
  lang: AppLang
): Promise<TcgCardDetail | null> {
  const key = `${lang}:${cardId}`;
  if (cardDetailCache.has(key)) {
    return cardDetailCache.get(key)!;
  }

  if (lang === "en") {
    let data = (await tcgdexEn.card.get(cardId)) as TcgCardDetail | null;
    if (!data) {
      data = (await tcgdexPt.card.get(cardId)) as TcgCardDetail | null;
    }
    if (data) cardDetailCache.set(key, data);
    return data;
  }

  // When lang === "pt": always try official TCGdex PT first!
  const ptData = (await tcgdexPt.card.get(cardId)) as TcgCardDetail | null;
  if (ptData) {
    const normalized: TcgCardDetail = {
      ...ptData,
      types: ptData.types?.map((t) => TYPE_PT_MAP[t] || t),
      rarity: ptData.rarity ? RARITY_PT_MAP[ptData.rarity] || ptData.rarity : undefined,
    };
    cardDetailCache.set(key, normalized);
    return normalized;
  }

  // Fallback to EN and automatically translate attacks & abilities into PT-BR!
  const enData = (await tcgdexEn.card.get(cardId)) as TcgCardDetail | null;
  if (!enData) return null;

  const translated = await translateCardDetailToPt(enData);
  cardDetailCache.set(key, translated);
  return translated;
}
