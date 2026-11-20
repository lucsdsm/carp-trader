import { useCallback, useState } from "react";

import type {
  TradeHighlight,
  TradePoint,
} from "../../types/trade";

export function useTradeHighlight() {
  const [highlight, setHighlight] =
    useState<TradeHighlight | null>(null);

  const clearHighlight = useCallback(() => {
    setHighlight(null);
  }, []);

  function matchesHighlight(point: TradePoint) {
    if (!highlight) return false;

    if (point.id === highlight.sourcePointId) {
      return false;
    }

    return point[highlight.targetDirection].includes(
      highlight.productId,
    );
  }

  return {
    highlight,
    setHighlight,
    clearHighlight,
    matchesHighlight,
  };
}