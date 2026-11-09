import type { TradePoint } from "../types/trade";

export const tradePoints: TradePoint[] = [
  {
    id: "highstreetstore",
    mapId: "west-coast",
    name: "High Street Store",
    position: {
      x: 1649,
      y: 1714,
    },
    icon: "ShoppingBag",
    
    buys: ["coal", "fuel"],
    sells: ["tools", "supplies"],
  },
  {
    id: "sandquery",
    mapId: "west-coast",
    name: "Sand Query",
    position: {
      x: 1800,
      y: 1804,
    },
    icon: "Shovel",

    buys: ["coal", "fuel"],
    sells: ["tools", "supplies"],
  },
];