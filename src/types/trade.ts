import type { icons } from "lucide";

export type TradePointIcon = keyof typeof icons;

export type MapId = "utah" | "east-coast" | "west-coast";

export interface MapPosition {
  x: number;
  y: number;
}

export interface TradePoint {
  id: string;
  mapId: MapId;
  name: string;
  position: MapPosition;
  icon?: TradePointIcon;
}