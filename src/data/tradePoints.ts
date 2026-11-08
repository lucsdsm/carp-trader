import type { TradePoint } from "../types/trade";

export const tradePoints: TradePoint[] = [
  {
    id: "west-coast-point-001",
    mapId: "west-coast",
    name: "Fábrica de exemplo",
    position: {
      x: 1200,
      y: 800,
    },
    icon: "factory",
  },
  {
    id: "west-coast-point-002",
    mapId: "west-coast",
    name: "Depósito de exemplo",
    position: {
      x: 1500,
      y: 1000,
    },
    icon: "warehouse",
  },
  {
    id: "west-coast-point-003",
    mapId: "west-coast",
    name: "Ponto sem ícone",
    position: {
      x: 1800,
      y: 1200,
    },
  },
];