import { useState } from "react";

import type {
  MapId,
  TradeDirection,
  TradeRating,
} from "../../types/trade";

interface UseTradeRatingOptions {
  mapId: MapId;
  pointId: string;
  productId: string;
  direction: TradeDirection;
}

function isTradeRating(value: unknown): value is TradeRating {
  return (
    value === "good" ||
    value === "neutral" ||
    value === "bad"
  );
}

function readRating(key: string): TradeRating | null {
  try {
    const value = localStorage.getItem(key);

    return isTradeRating(value) ? value : null;
  } catch {
    return null;
  }
}

export function useTradeRating({
  mapId,
  pointId,
  productId,
  direction,
}: UseTradeRatingOptions) {
  const storageKey = `carp-trader:rating:v1:${JSON.stringify([
    mapId,
    pointId,
    direction,
    productId,
  ])}`;

  const [rating, setRating] = useState<TradeRating | null>(
    () => readRating(storageKey),
  );

  const [error, setError] = useState<string | null>(null);

  function changeRating(value: string) {
    if (value !== "" && !isTradeRating(value)) {
      return;
    }

    const nextRating = value === "" ? null : value;

    setRating(nextRating);

    try {
      if (nextRating === null) {
        localStorage.removeItem(storageKey);
      } else {
        localStorage.setItem(storageKey, nextRating);
      }

      setError(null);
    } catch {
      setError(
        "A avaliação foi alterada, mas não pôde ser salva neste navegador.",
      );
    }
  }

  return {
    rating,
    error,
    changeRating,
  };
}